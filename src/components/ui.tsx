import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { formatDate, formatSize, pickInstallers, releaseTitle } from '../lib/github';
import { useReleases } from '../lib/releases';

/* Reveal: one short rise when a piece first enters the room. With
   reduced motion (or no IntersectionObserver) everything is simply
   already there - the CSS media query agrees, belt and braces. */
export function Reveal({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'figure';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setIsIn(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setIsIn(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref as never} className={`reveal ${isIn ? 'is-in' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

export function PageTitle({ title }: { title: string }) {
  useEffect(() => {
    document.title = title;
  }, [title]);
  return null;
}

export function SectionHead({
  eyebrow,
  children,
  lede,
}: {
  eyebrow: string;
  children: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <Reveal className="mb-[clamp(40px,6vw,68px)] max-w-[760px]">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="display text-[clamp(30px,4.6vw,54px)] leading-[1.08]">{children}</h2>
      {lede ? <p className="mt-[26px] max-w-[680px] text-lg text-ink-2">{lede}</p> : null}
    </Reveal>
  );
}

export function PageHead({
  eyebrow,
  children,
  lede,
}: {
  eyebrow: string;
  children: ReactNode;
  lede?: ReactNode;
}) {
  return (
    <Reveal className="max-w-[820px]">
      <p className="eyebrow">
        <span aria-hidden="true" className="mr-1.5 text-amber">✦</span>
        {eyebrow}
      </p>
      <h1 className="display text-[clamp(38px,7vw,76px)] leading-[1.02]">{children}</h1>
      {lede ? <p className="mt-7 max-w-[680px] text-lg text-ink-2">{lede}</p> : null}
    </Reveal>
  );
}

/* The download buttons, in both honest states. When an installer is
   attached to the latest release this is a real download with its
   size; until then it links to the release and to the source build.
   The nav, hero, download page and closing all read the same context,
   so they can never disagree with each other. */
export function DownloadButtons({
  large = false,
  align = 'center',
  sourceHref = '/download#source',
}: {
  large?: boolean;
  align?: 'center' | 'start';
  sourceHref?: string;
}) {
  const { latest } = useReleases();
  const { primary, secondary } = pickInstallers(latest.assets);
  const size = large ? ' btn-large' : '';
  const row = `flex flex-wrap items-center gap-3.5 ${align === 'center' ? 'justify-center' : 'justify-start'} max-[680px]:flex-col max-[680px]:items-stretch`;

  if (primary) {
    return (
      <div className={row}>
        <a className={`btn btn-primary${size}`} href={primary.browser_download_url}>
          Download Velora {latest.tag_name} for Windows
          {formatSize(primary.size) ? <small>{formatSize(primary.size)}</small> : null}
        </a>
        {secondary ? (
          <a className={`btn btn-ghost${size}`} href={secondary.browser_download_url}>
            {/\.msi$/i.test(secondary.name) ? 'MSI instead' : 'Setup .exe instead'}
            {formatSize(secondary.size) ? <small>{formatSize(secondary.size)}</small> : null}
          </a>
        ) : (
          <Link className={`btn btn-ghost${size}`} to="/releases">Release notes</Link>
        )}
      </div>
    );
  }
  return (
    <div className={row}>
      <a className={`btn btn-primary${size}`} href={latest.html_url}>
        Velora {latest.tag_name} on GitHub
      </a>
      <Link className={`btn btn-ghost${size}`} to={sourceHref}>
        Build it from source
      </Link>
    </div>
  );
}

export function DownloadNote() {
  const { latest } = useReleases();
  const { primary } = pickInstallers(latest.assets);
  const date = formatDate(latest.published_at);
  return (
    <p className="mx-auto mt-5 max-w-[560px] text-[14.5px] leading-[1.6] text-ink-3">
      {primary ? (
        <>
          <strong className="font-semibold text-ink-2">
            {latest.tag_name} - {releaseTitle(latest)}.
          </strong>{' '}
          Released {date}, straight from{' '}
          <a className="text-link" href={latest.html_url}>GitHub Releases</a>. Free and MIT
          licensed; no account, and Velora itself sends no telemetry.
        </>
      ) : (
        <>
          <strong className="font-semibold text-ink-2">
            {latest.tag_name} - {releaseTitle(latest)}
          </strong>{' '}
          is out{date ? ` (${date})` : ''}. The Windows installer is coming to this page: the
          moment it's attached to the{' '}
          <a className="text-link" href={latest.html_url}>GitHub release</a>, this becomes a real
          download button by itself. Until then, building from source takes four commands.
        </>
      )}
    </p>
  );
}

export function CodeBlock({ code, label = 'Copy' }: { code: string; label?: string }) {
  const [text, setText] = useState(label);
  const copy = async () => {
    const done = (value: string) => {
      setText(value);
      window.setTimeout(() => setText(label), 2000);
    };
    try {
      await navigator.clipboard.writeText(code);
      done('Copied');
    } catch {
      done('Select it above');
    }
  };
  return (
    <div className="relative my-5 rounded-[18px] border border-line-strong bg-[rgba(14,16,28,0.9)]">
      <button
        type="button"
        onClick={copy}
        className="absolute top-3 right-3 cursor-pointer rounded-full border border-line-strong bg-glass-soft px-4 py-[7px] text-[13px] font-[550] text-ink-2 transition-colors hover:bg-glass-hover hover:text-ink"
      >
        {text}
      </button>
      <pre className="overflow-x-auto p-6 pr-24 font-mono text-[13.5px] leading-[1.75] text-[#d8d3f5] max-[680px]:p-4 max-[680px]:pt-[52px]">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function Keys({ children }: { children: ReactNode }) {
  return <span className="inline-flex gap-1">{children}</span>;
}

export const SOURCE_COMMANDS = `git clone https://github.com/adil12hassan/velora-ide.git
cd velora-ide
npm install
npm run tauri build`;
