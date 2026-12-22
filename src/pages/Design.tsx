import { Piece, cardBody, cardTitle, section } from '../components/topic';
import { PageTitle, Reveal, SectionHead } from '../components/ui';

export function Design() {
  return (
    <>
      <PageTitle title="Velora's design - a studio canvas, not a window full of bars" />
      <section className={section} aria-labelledby="design-title">
        <SectionHead
          eyebrow="The design"
          lede={<>You won't find an activity bar glued to the left edge, a strip of square tabs across the top, or a thin blue status bar along the bottom, because none of those things had to exist. Instead, a deep, quiet backdrop is lit by slow aurora colour - iris, rose, jade, a little champagne - with a fine grain over it so the room never feels printed. Everything you work with floats on that canvas.</>}
        >
          <span id="design-title">Nothing was borrowed,<br /><em>so nothing had to stay.</em></span>
        </SectionHead>

        <div className="grid grid-cols-6 gap-[18px] max-[980px]:grid-cols-2 max-[680px]:grid-cols-1">
          <Piece
            className="col-span-4 max-[980px]:col-span-2 max-[680px]:col-span-1"
            title="The command island"
            visual={
              <div className="mini">
                <div className="mx-auto flex w-full max-w-[460px] items-center gap-3 rounded-full border border-line-strong bg-[rgba(34,38,62,0.92)] py-[13px] pr-4 pl-5 text-accent shadow-float">
                  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                  <span className="flex-1 text-left text-[14.5px] text-ink-3">Run a command…</span>
                  <span className="inline-flex gap-1"><kbd>Ctrl</kbd><kbd>K</kbd></span>
                </div>
              </div>
            }
          >
            One pill, centred at the top. Files and commands both start here - <kbd>Ctrl+K</kbd> for
            commands, <kbd>Ctrl+P</kbd> for files, <kbd>Tab</kbd> to move between them. A few letters
            are usually enough.
          </Piece>

          <Piece
            className="col-span-2 max-[980px]:col-span-1"
            title="Document pills"
            visual={
              <div className="mini"><div className="flex flex-wrap justify-center gap-2">
                <span className="doc-pill is-active"><i className="dot bg-accent" />main.rs</span>
                <span className="doc-pill"><i className="dot bg-jade" />App.tsx<i className="dot bg-amber shadow-[0_0_8px_rgba(238,194,127,0.7)]" /></span>
                <span className="doc-pill"><i className="dot bg-rose" />README.md</span>
              </div></div>
            }
          >
            Open files are pills, not tabs. A coloured dot names the file family, an amber dot means
            unsaved, and middle-click closes.
          </Piece>

          <Piece
            className="col-span-2 max-[980px]:col-span-1"
            title="The project card"
            visual={
              <div className="mini">
                <div className="mx-auto inline-flex gap-[3px] rounded-full border border-line bg-[rgba(12,14,24,0.6)] p-1">
                  <span className="rounded-full bg-[rgba(52,57,92,0.95)] px-[18px] py-1.5 text-[13px] font-[550] text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]">Files</span>
                  {['Search', 'Git'].map((t) => <span key={t} className="rounded-full px-[18px] py-1.5 text-[13px] font-[550] text-ink-3">{t}</span>)}
                </div>
                <div className="grid justify-items-center gap-[9px]">
                  {['58%', '76%', '44%', '66%'].map((w, i) => (
                    <i key={w} className={`block h-[7px] rounded-full ${i === 1 ? 'bg-[rgba(157,140,255,0.4)]' : 'bg-white/[0.13]'}`} style={{ width: w }} />
                  ))}
                </div>
              </div>
            }
          >
            Your tree, project search and Git in a single glass card. All three stay mounted, so a
            search survives a glance at the tree.
          </Piece>

          <Piece
            className="col-span-2 max-[980px]:col-span-1"
            title="The sheet"
            visual={
              <div className="mini !bg-sheet">
                <pre className="overflow-x-auto font-mono text-[13.5px] leading-[1.75]"><code><span className="text-[rgba(232,230,246,0.42)]">{'// the sheet keeps its calm'}</span>{'\n'}<span className="text-[#b3a3ff]">fn</span> <span className="text-amber">scan</span>(root: &amp;Path) {'{'}{'\n'}    <span className="text-jade">walk</span>(root, bounded()){'\n'}{'}'}</code></pre>
              </div>
            }
          >
            Code sits on a sheet laid over the canvas - mostly opaque, so text always has even
            ground under it. The editor's background matches the sheet exactly, so there's no seam
            where editing begins.
          </Piece>

          <Piece
            className="col-span-2 max-[980px]:col-span-1"
            title="The context card"
            visual={
              <div className="mini"><div className="grid gap-3">
                {[['Language', 'Rust'], ['Lines', '1,204'], ['Outline', 'scan · walk · search']].map(([k, v]) => (
                  <span key={k} className="flex justify-between gap-4 font-mono text-[13.5px] text-ink">
                    <small className="pt-[3px] font-sans text-[10.5px] font-semibold tracking-[0.16em] text-ink-3 uppercase">{k}</small>{v}
                  </span>
                ))}
              </div></div>
            }
          >
            It appears on the right only when it has something to say: real facts about the open
            file, and an outline you can jump through.
          </Piece>

          <Reveal as="article" className="glass-card col-span-6 grid grid-cols-[1.3fr_1fr] items-center gap-x-12 gap-y-5 px-8 pt-[30px] pb-[34px] max-[980px]:col-span-2 max-[980px]:grid-cols-1 max-[680px]:col-span-1 max-[680px]:px-6">
            <div aria-hidden="true" className="mini !flex-row flex-nowrap items-center justify-between gap-3 max-[680px]:justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-[rgba(34,38,62,0.9)] px-4 py-2 font-mono text-[12.5px] whitespace-nowrap text-ink-2 max-[680px]:hidden"><i className="dot bg-jade" />Rust core</span>
              <div className="inline-flex items-center gap-4 rounded-full border border-line-strong bg-[rgba(34,38,62,0.94)] px-[22px] py-4 shadow-float">
                {[0, 1, 2].map((i) => (
                  <i key={i} className={`relative h-[17px] w-[17px] shrink-0 rounded-md border-[1.6px] ${i === 2 ? 'border-ink bg-white/10 after:absolute after:-bottom-[11px] after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-accent after:shadow-[0_0_9px_var(--color-accent)] after:content-[""]' : 'border-[rgba(232,230,246,0.45)]'}`} />
                ))}
                <span className="h-5 w-px bg-line-strong" />
                {[3, 4].map((i) => <i key={i} className="h-[17px] w-[17px] shrink-0 rounded-md border-[1.6px] border-[rgba(232,230,246,0.45)]" />)}
                <span className="h-5 w-px bg-line-strong" />
                <i className="h-[17px] w-[17px] shrink-0 rounded-md border-[1.6px] border-[rgba(232,230,246,0.45)]" />
              </div>
              <span className="inline-flex items-center rounded-full border border-line bg-[rgba(34,38,62,0.9)] px-4 py-2 font-mono text-[12.5px] whitespace-nowrap text-ink-2 max-[680px]:hidden">Ln 42, Col 9</span>
            </div>
            <div>
              <h3 className={`${cardTitle} mb-2.5`}>The dock</h3>
              <p className={cardBody}>
                Panels and preferences, centred at the bottom, with a little light under whatever is
                open. Quiet capsules on either side carry the core status and your cursor position.
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal className="glass-card mt-[18px] grid grid-cols-[auto_auto_auto_1fr] items-center gap-x-14 gap-y-9 px-11 py-10 max-[1080px]:grid-cols-3 max-[680px]:grid-cols-1 max-[680px]:gap-[26px] max-[680px]:px-[30px] max-[680px]:py-[34px]">
          <div><p className="font-display text-[30px] leading-[1.15] font-medium whitespace-nowrap italic">Fraunces</p><p className="mt-2 text-[13px] text-ink-3">Headings &amp; the welcome screen</p></div>
          <div><p className="text-[30px] leading-[1.15] font-[560] tracking-[-0.02em] whitespace-nowrap">Inter</p><p className="mt-2 text-[13px] text-ink-3">The interface, at reading size</p></div>
          <div><p className="pt-[5px] font-mono text-[22px] leading-[1.15] whitespace-nowrap">JetBrains Mono</p><p className="mt-2 text-[13px] text-ink-3">Code, with ligatures on</p></div>
          <p className="max-w-[420px] justify-self-end text-[15px] text-ink-2 max-[1080px]:col-span-full max-[1080px]:max-w-[640px] max-[1080px]:justify-self-start">
            Two lights - <em>Evening</em>, deep ink with aurora colour, and <em>Morning</em>, warm
            paper with soft colour - plus four accents: Iris, Champagne, Jade and Rose. Motion is
            short and physical, and it respects <code>prefers-reduced-motion</code>. This site does too.
          </p>
        </Reveal>
      </section>

    </>
  );
}
