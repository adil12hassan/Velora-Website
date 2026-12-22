/* ------------------------------------------------------------------ */
/*  Release notes: a deliberately small, safe Markdown renderer       */
/*                                                                     */
/*  Ported from the plain-HTML site's app.js. Everything is escaped   */
/*  first, and only then do we recognise a short list of Markdown     */
/*  shapes. Raw HTML in a release body can therefore never reach the  */
/*  page as HTML - it arrives as text, which is exactly what it       */
/*  should be. That escape-first order is the security argument for   */
/*  the one dangerouslySetInnerHTML on this site; don't reorder it.   */
/* ------------------------------------------------------------------ */

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function inlineMarkdown(text: string): string {
  const codeSpans: string[] = [];
  let out = escapeHtml(text);

  /* Code first, and held aside, so nothing inside it gets reinterpreted. */
  out = out.replace(/`([^`\n]+)`/g, (_m, code: string) => {
    codeSpans.push(`<code>${code}</code>`);
    return `\u0000${codeSpans.length - 1}\u0000`;
  });

  /* Images become their alt text; a changelog doesn't need remote pixels. */
  out = out.replace(/!\[([^\]]*)\]\([^)\s]+(?:\s+&quot;[^&]*&quot;)?\)/g, '$1');

  /* Links, https/http only. The URL is already escaped at this point. */
  out = out.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    (_m, label: string, url: string) => `<a href="${url}" rel="noopener">${label}</a>`,
  );
  out = out.replace(/&lt;(https?:\/\/[^\s&]+)&gt;/g, '<a href="$1" rel="noopener">$1</a>');

  out = out
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/__([^_]+)__/g, '<strong>$1</strong>')
    .replace(/(^|[^*\w])\*([^*\n]+)\*/g, '$1<em>$2</em>')
    .replace(/(^|[^_\w])_([^_\n]+)_/g, '$1<em>$2</em>')
    .replace(/~~([^~]+)~~/g, '<s>$1</s>');

  return out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => codeSpans[Number(i)] ?? '');
}

export function markdownToHtml(markdown: string): string {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n');
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: { type: 'ul' | 'ol'; items: string[] } | null = null;
  let quote: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length) {
      html.push(`<p>${inlineMarkdown(paragraph.join(' '))}</p>`);
      paragraph = [];
    }
  };
  const flushList = () => {
    if (list) {
      html.push(
        `<${list.type}>${list.items.map((item) => `<li>${inlineMarkdown(item)}</li>`).join('')}</${list.type}>`,
      );
      list = null;
    }
  };
  const flushQuote = () => {
    if (quote.length) {
      html.push(`<blockquote><p>${inlineMarkdown(quote.join(' '))}</p></blockquote>`);
      quote = [];
    }
  };
  const flushAll = () => { flushParagraph(); flushList(); flushQuote(); };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i] ?? '';
    const trimmed = line.trim();
    let match: RegExpMatchArray | null;

    if (!trimmed) { flushAll(); continue; }

    if (/^```/.test(trimmed)) {
      flushAll();
      const code: string[] = [];
      i++;
      while (i < lines.length && !/^```/.test((lines[i] ?? '').trim())) { code.push(lines[i] ?? ''); i++; }
      html.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
      continue;
    }

    /* Headings sit under the release's own title, so ## becomes h4. */
    if ((match = trimmed.match(/^(#{1,6})\s+(.*?)\s*#*$/))) {
      flushAll();
      const level = (match[1] ?? '').length <= 2 ? 4 : 5;
      html.push(`<h${level}>${inlineMarkdown(match[2] ?? '')}</h${level}>`);
      continue;
    }

    if (/^([-*_])(\s*\1){2,}$/.test(trimmed)) { flushAll(); html.push('<hr>'); continue; }

    const next = lines[i + 1] ?? '';
    if (trimmed.includes('|') && /^\s*\|?[\s:|-]+\|[\s:|-]*$/.test(next) && next.includes('-')) {
      flushAll();
      const cells = (row: string) =>
        row.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = cells(trimmed);
      const rows: string[][] = [];
      i += 2;
      while (i < lines.length && (lines[i] ?? '').trim() && (lines[i] ?? '').includes('|')) {
        rows.push(cells(lines[i] ?? '')); i++;
      }
      i--;
      html.push(
        '<div class="table-scroll"><table><thead><tr>' +
          head.map((c) => `<th>${inlineMarkdown(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          rows.map((row) => `<tr>${row.map((c) => `<td>${inlineMarkdown(c)}</td>`).join('')}</tr>`).join('') +
          '</tbody></table></div>',
      );
      continue;
    }

    if ((match = trimmed.match(/^>\s?(.*)$/))) {
      flushParagraph(); flushList();
      quote.push(match[1] ?? '');
      continue;
    }
    if ((match = line.match(/^\s*[-*+]\s+(.*)$/))) {
      flushParagraph(); flushQuote();
      if (!list || list.type !== 'ul') { flushList(); list = { type: 'ul', items: [] }; }
      list.items.push((match[1] ?? '').replace(/^\[[ xX]\]\s*/, ''));
      continue;
    }
    if ((match = line.match(/^\s*\d+[.)]\s+(.*)$/))) {
      flushParagraph(); flushQuote();
      if (!list || list.type !== 'ol') { flushList(); list = { type: 'ol', items: [] }; }
      list.items.push(match[1] ?? '');
      continue;
    }
    if (list && /^\s{2,}\S/.test(line)) {
      list.items[list.items.length - 1] += ` ${trimmed}`;
      continue;
    }
    flushList(); flushQuote();
    paragraph.push(trimmed);
  }
  flushAll();
  return html.join('\n');
}
