import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { DownloadButtons, DownloadNote, PageTitle, Reveal, SectionHead } from '../components/ui';
import { REPO_URL, pickInstallers } from '../lib/github';
import { useReleases } from '../lib/releases';

const section = 'mx-auto max-w-page px-6 pt-[clamp(80px,11vw,150px)]';
const cardTitle = 'font-display text-2xl font-[540] tracking-[-0.01em]';
const cardBody = 'text-[15.5px] text-ink-2';

function Piece({ visual, title, children, className = '' }: { visual: ReactNode; title: string; children: ReactNode; className?: string }) {
  return (
    <Reveal as="article" className={`glass-card px-8 pt-[30px] pb-[34px] max-[680px]:px-6 max-[680px]:pt-7 max-[680px]:pb-8 ${className}`}>
      <div aria-hidden="true" className="mb-[26px]">{visual}</div>
      <h3 className={`${cardTitle} mb-2.5`}>{title}</h3>
      <p className={cardBody}>{children}</p>
    </Reveal>
  );
}

function Feature({ tag, title, children, note }: { tag: ReactNode; title: string; children: ReactNode; note?: ReactNode }) {
  return (
    <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6 max-[680px]:pt-7 max-[680px]:pb-8">
      {tag}
      <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540] tracking-[-0.01em]">{title}</h3>
      <p className={cardBody}>{children}</p>
      {note ? <p className="mt-4 text-[14.5px] text-ink-3">{note}</p> : null}
    </Reveal>
  );
}

const keys = (items: string[]) => (
  <p className="flex gap-[5px] [&_kbd]:px-2.5 [&_kbd]:pt-[3px] [&_kbd]:pb-1 [&_kbd]:text-[12.5px] [&_kbd]:text-ink">
    {items.map((k) => <kbd key={k}>{k}</kbd>)}
  </p>
);
const tag = (text: string) => (
  <p className="text-[11px] font-[650] tracking-[0.18em] text-amber uppercase">{text}</p>
);

const COMING: [string, string][] = [
  ['Extensions', "Velora's own small API — reusing another editor's extension host costs more than it's worth"],
  ['Language servers', 'real diagnostics and go-to-definition'],
  ['Proper C++ configuration', 'include paths, build tasks, a debugger'],
  ['Split editing', 'two sheets on the canvas'],
  ['File watching', 'the tree refreshes itself'],
  ['Project-wide replace', 'search already knows where everything is'],
];

function Stat({ value, unit, title, before, after, width, label, children }: {
  value: string; unit: string; title: string; before: string; after: string;
  width: string; label: string; children: ReactNode;
}) {
  return (
    <Reveal as="article" className="glass-card px-9 pt-[38px] pb-10 max-[980px]:max-w-[560px]">
      <p className="stat-value text-[clamp(64px,6vw,88px)]">{value}<span className="ml-1 text-[0.38em] italic">{unit}</span></p>
      <h3 className="mt-[18px] mb-[22px] text-base font-[620]">{title}</h3>
      <div className="grid gap-2" role="img" aria-label={label}>
        <span className="relative block h-[26px] w-full rounded-full bg-white/[0.09]">
          <small className="absolute inset-0 flex items-center px-3.5 font-mono text-[11.5px] whitespace-nowrap text-ink-3">{before}</small>
        </span>
        <span className="relative block h-[26px] min-w-16 rounded-full bg-gradient-to-r from-accent-deep to-[#a893ff] shadow-[0_6px_20px_-6px_rgba(124,108,240,0.7)]" style={{ width }}>
          <small className="absolute inset-0 flex items-center px-3.5 font-mono text-[11.5px] font-semibold whitespace-nowrap text-accent-ink">{after}</small>
        </span>
      </div>
      <p className="mt-[22px] text-[15px] text-ink-2">{children}</p>
    </Reveal>
  );
}

export function Home() {
  const { latest } = useReleases();
  const { primary } = pickInstallers(latest.assets);

  return (
    <>
      <PageTitle title="Velora — a quiet studio for code" />

      <section className="mx-auto max-w-page px-6 pt-[clamp(70px,10vw,130px)] text-center" aria-labelledby="hero-title">
        <Reveal className="mx-auto max-w-[820px]">
          <p className="eyebrow"><span aria-hidden="true" className="mr-1.5 text-amber">✦</span>ARQYON Tech · a personal studio, built properly</p>
          <h1 id="hero-title" className="display text-[clamp(56px,9vw,108px)] leading-[0.98] tracking-[-0.02em] font-[460]">
            A quiet studio<br /><em>for code.</em>
          </h1>
          <p className="mx-auto mt-8 max-w-[640px] text-[clamp(17px,2vw,19.5px)] text-ink-2">
            Velora is a premium desktop IDE with a native Rust core — designed from scratch
            rather than borrowed from another editor. Your project floats on a calm, lit canvas
            as frosted glass, and nothing sits on screen that you didn't ask for.
          </p>
          <div className="mt-[42px]" aria-live="polite">
            <DownloadButtons large />
            <DownloadNote />
          </div>
          <ul className="mt-[38px] flex flex-wrap justify-center gap-2" aria-label="Velora at a glance">
            {['Rust core · Tauri 2', 'MIT licensed', 'No account, no telemetry', 'Works offline'].map((fact) => (
              <li key={fact} className="rounded-full border border-line bg-glass-soft px-[15px] py-1.5 text-[13px] font-medium text-ink-2">{fact}</li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="figure" className="relative mx-auto mt-[clamp(56px,8vw,92px)] max-w-[1080px]">
          <div className="shot-glow" aria-hidden="true" />
          <picture className="relative block rounded-[34px] border border-line-strong bg-[rgba(34,38,62,0.55)] p-2.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-[18px] max-[680px]:rounded-3xl max-[680px]:p-1.5">
            <source type="image/webp" srcSet="/assets/velora-app-800.webp 800w, /assets/velora-app.webp 1440w" sizes="(max-width: 760px) 94vw, (max-width: 1200px) 90vw, 1080px" />
            <img
              src="/assets/velora-app.jpg" width="1440" height="900" fetchPriority="high"
              className="block h-auto w-full rounded-[25px] max-[680px]:rounded-[18px]"
              alt="Velora itself, running as a real desktop app. Its welcome screen floats as one large frosted-glass card on a deep ink canvas lit by iris and jade aurora colour, with a centred command island at the top and a capsule dock at the bottom. The greeting reads “Good morning, Adil. What are we building?”"
            />
          </picture>
          <figcaption className="relative mt-[22px] text-sm text-ink-3">
            The real desktop app, not a render — Velora's welcome screen, with the command island
            above and the dock below.
          </figcaption>
        </Reveal>
      </section>

      <section id="design" className={section} aria-labelledby="design-title">
        <SectionHead
          eyebrow="The design"
          lede={<>You won't find an activity bar glued to the left edge, a strip of square tabs across the top, or a thin blue status bar along the bottom, because none of those things had to exist. Instead, a deep, quiet backdrop is lit by slow aurora colour — iris, rose, jade, a little champagne — with a fine grain over it so the room never feels printed. Everything you work with floats on that canvas.</>}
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
            One pill, centred at the top. Files and commands both start here — <kbd>Ctrl+K</kbd> for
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
            Code sits on a sheet laid over the canvas — mostly opaque, so text always has even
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
            Two lights — <em>Evening</em>, deep ink with aurora colour, and <em>Morning</em>, warm
            paper with soft colour — plus four accents: Iris, Champagne, Jade and Rose. Motion is
            short and physical, and it respects <code>prefers-reduced-motion</code>. This site does too.
          </p>
        </Reveal>
      </section>

      <section id="features" className={section} aria-labelledby="features-title">
        <SectionHead
          eyebrow="What works today"
          lede={<>Everything below is real, and it's been used to build real things. Anything that isn't built yet is labelled <em>coming</em> — in the app, and here — rather than drawn as if it works. The <Link className="text-link" to="/guide">guide</Link> walks through each piece properly.</>}
        >
          <span id="features-title">Calm on the surface.<br /><em>Serious underneath.</em></span>
        </SectionHead>

        <div className="grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
          <Reveal as="article" className="glass-card col-span-full grid grid-cols-[1fr_1.08fr] items-center gap-11 px-[38px] pt-9 pb-10 max-[980px]:grid-cols-1 max-[980px]:gap-8 max-[680px]:px-6">
            <div>
              {keys(['Ctrl', '`'])}
              <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540]">A real terminal</h3>
              <p className={cardBody}>
                A proper pseudo-terminal in Rust — ConPTY on Windows, PowerShell by default, your
                project as the working directory. Sessions are pills, colours stay intact, and shells
                keep running while the card is hidden. When a dev server prints its localhost address,
                Velora offers to open it in the browser card.
              </p>
            </div>
            <div aria-hidden="true" className="overflow-hidden rounded-[22px] border border-line-strong bg-[rgba(14,16,28,0.88)] shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <div className="flex flex-wrap gap-2 px-[18px] pt-4">
                <span className="doc-pill is-active"><i className="dot bg-accent" />PowerShell</span>
                <span className="doc-pill"><i className="dot bg-jade" />dev server</span>
              </div>
              <pre className="overflow-x-auto px-[22px] pt-5 pb-6 font-mono text-[13.5px] leading-[1.75] text-ink-2"><code><span className="text-[rgba(232,230,246,0.42)]">{'PS D:\\projects\\your-app>'}</span> npm run dev{'\n'}<span className="text-jade">  ready</span> <span className="text-[rgba(232,230,246,0.42)]">in 312 ms</span>{'\n'}  Local:   <span className="text-[#b3a3ff]">http://localhost:5173/</span>{'\n'}<span className="text-[rgba(232,230,246,0.42)]">{'PS D:\\projects\\your-app>'}</span> <span className="caret" /></code></pre>
            </div>
          </Reveal>

          <Feature tag={keys(['F5'])} title="Run the file in front of you" note="HTML doesn't run in a terminal, of course. It previews, in the app.">
            Velora saves first, checks the toolchain is really installed, then runs the right command
            in the terminal — Node, a local <code>tsx</code> for TypeScript, Python, <code>cargo run</code>,
            Go, Java, PHP, PowerShell, and a simple single-file compile for C and C++.
          </Feature>
          <Feature tag={keys(['Ctrl', '⇧', 'F'])} title="Search, in Rust">
            Project search runs natively in the core, honouring your root <code>.gitignore</code> and
            skipping <code>node_modules</code>, <code>target</code> and friends. Matches group by file
            with real timings, and a click lands you on the exact line and column.
          </Feature>

          <Reveal as="article" className="glass-card col-span-full grid grid-cols-[1fr_1.08fr] items-center gap-11 px-[38px] pt-9 pb-10 max-[980px]:grid-cols-1 max-[980px]:gap-8 max-[680px]:px-6">
            <div>
              {tag('New in v0.3.0')}
              <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540]">Your work survives</h3>
              <p className={cardBody}>
                Dirty buffers back themselves up about a second after you stop typing, whatever your
                settings say, and Velora offers them back on the next launch. Saves are atomic, so a
                crash mid-write can't truncate a file. And when a file changes on disk underneath you,
                the save blocks and you get a choice — Compare, Overwrite or Revert — instead of a
                silent loss.
              </p>
              <p className="mt-4 text-[14.5px] text-ink-3">Autosave is guarded and off by default. Delay-based autosaves never reformat under your cursor.</p>
            </div>
            <div aria-hidden="true" className="rounded-[22px] border border-line-strong bg-[rgba(34,38,62,0.82)] p-7 shadow-[0_30px_60px_-24px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.1)]">
              <p className="font-display text-[22px] font-[540]">Recovered work</p>
              <p className="mt-2 text-[14.5px] text-ink-2">One document had unsaved changes when Velora closed. It's exactly as you left it.</p>
              <div className="my-5 flex flex-wrap items-center gap-[11px] rounded-2xl border border-line bg-[rgba(12,14,24,0.5)] px-[18px] py-[15px] font-mono text-[13.5px]">
                <i className="dot bg-amber shadow-[0_0_8px_rgba(238,194,127,0.7)]" />
                <span>src/lib/session.ts</span>
                <small className="ml-auto font-sans text-[12.5px] text-ink-3">backed up 1s after you stopped typing</small>
              </div>
              <div className="flex flex-wrap gap-[9px]">
                <span className="rounded-full bg-gradient-to-b from-[#a893ff] to-accent-deep px-[18px] py-2 text-[13.5px] font-[550] text-accent-ink">Restore</span>
                {['Compare', 'Discard'].map((b) => (
                  <span key={b} className="rounded-full border border-line-strong bg-glass-soft px-[18px] py-2 text-[13.5px] font-[550] text-ink-2">{b}</span>
                ))}
              </div>
            </div>
          </Reveal>

          <Feature tag={tag('Git, properly')} title="Git that acts">
            Stage and unstage per file or all at once, discard with a confirmation, commit, switch and
            create branches, pull and push with Git's own output shown, and side-by-side diffs. It runs
            your system Git with explicit arguments — never a shell string built from input.
          </Feature>
          <Feature tag={tag('Previews & browser')} title="See it without leaving">
            Markdown previews in Velora's own type, syncing with the source by line rather than by
            proportion. HTML previews with its CSS, JS and images, reloading in place on save so your
            scroll position survives. The in-app browser understands a bare port number, and a site
            that refuses to be framed gets a plain explanation instead of a blank card.
          </Feature>
          <Feature tag={tag('Everyday editing')} title="The familiar parts, kept">
            Monaco editing with its own keys intact, so multi-cursor and <kbd>Alt+↑</kbd> behave the way
            your fingers expect. Files the VS Code way, too: new files land inside whatever's selected,
            typed in place, with nested paths like <code>src/lib/util.ts</code> creating their folders
            along the way.
          </Feature>
          <Feature tag={tag('No account · no telemetry')} title="Quiet by construction">
            The editor engine, every language worker and all three typefaces ship inside Velora. The
            only network requests it makes are ones you asked for — a page in the browser card, a badge
            in a README, a <code>git pull</code>. React never touches the filesystem; every disk
            operation goes through a checked Rust command that keeps paths inside the open project.
          </Feature>
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-[22px] font-display text-2xl font-[460] text-ink-2 italic">Coming, and not pretended at today</h3>
          <ul className="grid grid-cols-3 gap-3.5 max-[980px]:grid-cols-1">
            {COMING.map(([name, note]) => (
              <li key={name} className="rounded-[20px] border border-dashed border-white/[0.18] bg-white/[0.02] px-[22px] py-5">
                <span className="flex flex-wrap items-center gap-2.5 text-[15px] font-semibold">{name}<span className="coming-badge">coming</span></span>
                <small className="mt-[7px] block text-[13.5px] leading-[1.55] text-ink-3">{note}</small>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section id="performance" className={section} aria-labelledby="performance-title">
        <SectionHead
          eyebrow="Performance"
          lede={<>These are the numbers from Velora's own 0.2.0 work, and they're the only ones on this site. The heavy panels — editor, terminal, Markdown, browser — all load lazily, so startup doesn't pay for what you never open, and the core does its reading on Tauri's async runtime so the window never freezes while a large project is read.</>}
        >
          <span id="performance-title">Measured,<br /><em>not claimed.</em></span>
        </SectionHead>
        <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-1">
          <Stat value="31" unit="ms" title="To scan 12,001 files" before="473 ms before" after="31 ms" width="7%" label="Project scan improved from 473 milliseconds to 31 milliseconds">
            The Rust core walks the tree once, bounded and gitignore-aware, and says plainly when a
            project is large enough that the tree is partial.
          </Stat>
          <Stat value="295" unit="ms" title="Worst-case project search" before="799 ms before" after="295 ms" width="37%" label="Worst-case search improved from 799 milliseconds to 295 milliseconds">
            That's the deliberately unkind case. Ordinary searches show their real timing in the card,
            because Velora would rather show you than tell you.
          </Stat>
          <Stat value="−91" unit="%" title="JavaScript at startup" before="4.5 MB before" after="≈420 kB" width="9%" label="Initial JavaScript bundle dropped from 4.5 megabytes to about 420 kilobytes">
            Monaco, the terminal and the previews arrive when you first ask for them. The welcome
            screen stays light because it is.
          </Stat>
        </div>
      </section>

      <section className="mx-auto max-w-[780px] px-6 pt-[clamp(100px,13vw,180px)] pb-[clamp(90px,11vw,150px)] text-center" aria-labelledby="closing-title">
        <Reveal>
          <img src="/assets/velora.svg" alt="" width="64" height="64" className="mx-auto rounded-2xl shadow-float" />
          <h2 id="closing-title" className="display mt-9 text-[clamp(32px,4.4vw,48px)] leading-[1.12]">
            <em>Velum</em> — a veil, a sail,<br />and the light that moves across one.
          </h2>
          <p className="mx-auto mt-6 max-w-[520px] text-ink-2">
            That's the whole interface, really: glass over moving colour, with the work itself kept
            calm and opaque in the middle.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5 max-[680px]:[&>.btn]:flex-1">
            {primary ? (
              <a className="btn btn-primary btn-large" href={primary.browser_download_url}>Download Velora {latest.tag_name} for Windows</a>
            ) : (
              <Link className="btn btn-primary btn-large" to="/download">Get Velora</Link>
            )}
            <a className="btn btn-ghost btn-large" href={REPO_URL}>Star it on GitHub</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
