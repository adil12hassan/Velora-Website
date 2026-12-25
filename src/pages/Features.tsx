import { Link } from 'react-router-dom';
import { COMING, Feature, cardBody, keys, section, tag } from '../components/topic';
import { PageTitle, Reveal, SectionHead } from '../components/ui';

export function Features() {
  return (
    <>
      <PageTitle title="Velora features - terminal, F5, Git, previews and crash recovery" />
      <section className={section} aria-labelledby="features-title">
        <SectionHead
          eyebrow="What works today"
          lede={<>Everything below is in the current release, v0.3.5, and it's been used to build real things. The newest pieces are labelled <em>New in v0.3.5</em> where they appear. Anything that isn't built yet is labelled <em>coming</em> - in the app, and here - rather than drawn as if it works. The <Link className="text-link" to="/guide">guide</Link> walks through each piece properly.</>}
        >
          <span id="features-title">Calm on the surface.<br /><em>Serious underneath.</em></span>
        </SectionHead>

        <div className="grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
          <Reveal as="article" className="glass-card col-span-full grid grid-cols-[1fr_1.08fr] items-center gap-11 px-[38px] pt-9 pb-10 max-[980px]:grid-cols-1 max-[980px]:gap-8 max-[680px]:px-6">
            <div>
              {keys(['Ctrl', '`'])}
              <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540]">A real terminal</h3>
              <p className={cardBody}>
                A proper pseudo-terminal in Rust - ConPTY on Windows, PowerShell by default, your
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
            in the terminal - Node, a local <code>tsx</code> for TypeScript, Python, <code>cargo run</code>,
            Go, Java, PHP, PowerShell, and a simple single-file compile for C and C++.
          </Feature>
          <Feature tag={keys(['Ctrl', '⇧', 'F'])} title="Search, in Rust">
            Project search runs natively in the core, honouring your root <code>.gitignore</code> and
            skipping <code>node_modules</code>, <code>target</code> and friends. Matches group by file
            with real timings, and a click lands you on the exact line and column.
          </Feature>

          <Reveal as="article" className="glass-card col-span-full grid grid-cols-[1fr_1.08fr] items-center gap-11 px-[38px] pt-9 pb-10 max-[980px]:grid-cols-1 max-[980px]:gap-8 max-[680px]:px-6">
            <div>
              {tag('Crash recovery')}
              <h3 className="mt-3.5 mb-3 font-display text-[27px] font-[540]">Your work survives</h3>
              <p className={cardBody}>
                Dirty buffers back themselves up about a second after you stop typing, whatever your
                settings say, and Velora offers them back on the next launch. Saves are atomic, so a
                crash mid-write can't truncate a file. And when a file changes on disk underneath you,
                the save blocks and you get a choice - Compare, Overwrite or Revert - instead of a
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
            create branches, fetch, merge, rebase and stash, pull and push with Git's own output shown,
            and side-by-side diffs. GitHub sign-in runs through the device flow, with the token in your
            operating system's credential store only. It runs your system Git with explicit arguments -
            never a shell string built from input.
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
            only network requests it makes are ones you asked for - a page in the browser card, a badge
            in a README, a <code>git pull</code>. React never touches the filesystem; every disk
            operation goes through a checked Rust command that keeps paths inside the open project.
          </Feature>
        </div>


        <Reveal className="mt-14">
          <h3 className="mb-3 font-display text-2xl font-[460] text-ink-2 italic">New in v0.3.5</h3>
          <p className="mb-[22px] max-w-[720px] text-[15px] text-ink-3">
            v0.3.5 was released on 24 December 2026, so all of these are in the installer
            you can download today from GitHub Releases.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
          <Feature tag={tag('New in v0.3.5')} title="Format document">
            <kbd>Alt+Shift+F</kbd> formats the file in front of you, and the command palette adds
            Format document and Format selection. Buffer only - formatting never saves.
            TypeScript, JavaScript, JSON, CSS, SCSS, Less and HTML use Monaco's bundled
            formatters; Rust goes through your system <code>rustfmt</code>. A language with no
            formatter yet says so plainly instead of pretending.
          </Feature>
          <Feature tag={tag('New in v0.3.5')} title="Problems, and Check project">
            A Problems tab joins Output and Terminal on one header line in the bottom panel -
            <kbd>Ctrl+Shift+M</kbd> opens it. Live diagnostics for open files, grouped by file,
            with error and warning counts on the tab and in the bottom-right capsule.
            Check project runs your project's own tools over the whole project into the same
            list: the locally installed TypeScript with <code>tsc --noEmit</code> (never npx)
            and <code>cargo check</code>, fixed commands only, bounded and cancellable.
            It is not a language server - results are as fresh as the last check.
          </Feature>
          <Feature tag={tag('New in v0.3.5')} title="A terminal stack">
            With two or more terminals, a vertical list down the right side shows one row per
            session - active highlighted, click to switch, a cross to close just that session,
            a plus for a new one. It works in the bottom panel and in the editor area, and
            switching or closing one terminal never touches the others.
          </Feature>
          <Feature tag={tag('New in v0.3.5')} title="VS Icons, on by default">
            File and folder icons in the Explorer, on document pills and in the file palette,
            from a new official extension that is installed and enabled by default. Disabling
            it brings back the letter chips at once, with no restart. The artwork is a curated,
            unmodified subset of the vscode-icons project, bundled with the app and never
            downloaded - credit to the vscode-icons contributors, licensed CC BY-SA 4.0,
            with branded icons remaining their owners' copyright.
          </Feature>
          <Feature tag={tag('New in v0.3.5')} title="A new Velora mark">
            A V made of two frosted-glass panels, iris violet and jade, over a small amber
            cursor point on a deep ink tile. It replaces the ribbon mark in the app, the
            welcome screen and Preferences, and every app icon is generated from it - the
            same mark this site wears.
          </Feature>
          <Feature tag={tag('New in v0.3.5')} title="A quieter Explorer, your indentation">
            The Explorer stops showing <code>.git</code> at all - not at the project root, not
            nested - while <code>node_modules</code> and the other heavy folders still show
            dimmed. Indentation follows your project's root <code>.editorconfig</code> where
            it speaks, and the Tab size preference everywhere else. <kbd>Ctrl+G</kbd> goes to
            a line and <kbd>Alt+Z</kbd> toggles word wrap.
          </Feature>
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-3 font-display text-2xl font-[460] text-ink-2 italic">Coming in v0.3.6</h3>
          <p className="mb-[22px] max-w-[720px] text-[15px] text-ink-3">
            v0.3.6 is in development and not released yet, so none of this is in the
            v0.3.5 installer you can download today. It is labelled coming here, and
            in the app, until it ships.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-[18px] max-[680px]:grid-cols-1">
          <Feature tag={tag('Coming in v0.3.6')} title="Local Git, offline and signed out">
            Stage, commit, branch, merge, rebase, stash and history will work with no
            sign-in and no network - committing your own work should never wait on a
            login. Sign-in stays only for push, pull, fetch and GitHub features, and
            it will survive an offline reopen instead of looking logged out.
          </Feature>
          <Feature tag={tag('Coming in v0.3.6')} title="Drag the terminal, one header row">
            Drag the terminal between the bottom panel and the editor area, like
            VS Code, with one clean header row and a close cross that is always
            visible on every session. Sessions and scrollback survive the move.
          </Feature>
          <Feature tag={tag('Coming in v0.3.6')} title="A simple, standard terminal">
            TermTint is being removed in v0.3.6, so the terminal becomes plain and
            standard - and programs keep their own colours, the way npm and git
            colour their output in VS Code. The current v0.3.5 download still
            contains TermTint; the removal arrives with v0.3.6.
          </Feature>
          <Feature tag={tag('Coming in v0.3.6')} title="Apache 2.0, and the road to v1.0.0">
            The licence changes to Apache 2.0 from v0.3.6, with a NOTICE file
            carrying the attribution redistributors must preserve; v0.3.5 is still
            MIT. Behind the scenes the interface keeps splitting into smaller
            modules for speed, and the road to v1.0.0 is written down in the
            repository documentation.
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

    </>
  );
}
