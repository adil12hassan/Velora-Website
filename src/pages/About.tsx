import { Link } from 'react-router-dom';
import { PageHead, PageTitle, Reveal } from '../components/ui';
import { REPO_URL } from '../lib/github';

const DOCS: [string, string, string][] = [
  ['Licence', 'Apache 2.0 from v0.3.6, with a NOTICE attribution file; v0.3.5 is MIT', 'LICENSE'],
  ['Contributing', 'how a change gets in, and how to prove it', 'CONTRIBUTING.md'],
  ['Security', 'how to report something privately, and what the core enforces', 'SECURITY.md'],
  ['Contributors', 'who shaped it, AI assistance included, plus the good work it stands on', 'CONTRIBUTORS.md'],
];

export function About() {
  return (
    <div className="mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Velora is open source - ARQYON Tech, Apache 2.0 from v0.3.6, and how it's built" />
      <PageHead
        eyebrow="Open source"
        lede={<>Velora is a personal IDE that happens to be public. It is open source - MIT in the current v0.3.5 download, Apache 2.0 from v0.3.6 with a NOTICE attribution file. Use it, fork it, learn from it, build on it - and the code is the real thing: a Rust core with tests, Zod at every boundary, and nothing in the interface drawn to look finished before it is.</>}
      >
        Open source,<br /><em>meant sincerely.</em>
      </PageHead>

      <Reveal className="glass-card mt-[clamp(44px,6vw,68px)] grid grid-cols-[1.15fr_1fr] gap-x-[70px] gap-y-10 p-[clamp(36px,5vw,60px)] max-[980px]:grid-cols-1">
        <div>
          <h2 className="display text-[clamp(28px,3.6vw,40px)] leading-[1.12]">One person, <em>a clear rule.</em></h2>
          <p className="mt-5 text-ink-2">
            <strong className="text-ink">Syed Adil Hassan</strong> is the founder of{' '}
            <strong className="text-ink">ARQYON Tech</strong> - engineering intelligent, secure and
            scalable digital solutions - and Velora is his: the idea, the direction, and every product
            decision. An original design that refuses to copy VS Code, a Rust core where speed matters,
            VS Code-style file creation, the terminal, run-current-file, working Git, previews. He's the
            repository owner, the release publisher, and the person who tests it on Windows, which is
            where Velora actually lives.
          </p>
          <p className="mt-5 text-ink-2">
            The rule running through all of it is simple enough to say in one line:{' '}
            <em>nothing in Velora is faked.</em> Features that don't exist yet are labelled coming,
            numbers that weren't measured aren't printed, and this website won't show a download button
            until GitHub has a real installer to point it at. A personal tool can afford that kind of
            honesty, and it turns out other people like it too.
          </p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <a className="btn btn-primary" href={REPO_URL}>Read the code</a>
            <a className="btn btn-ghost" href={`${REPO_URL}/issues`}>Report something real</a>
          </div>
        </div>
        <nav aria-label="Project documents on GitHub" className="grid content-center">
          {DOCS.map(([title, note, file]) => (
            <a
              key={file}
              href={`${REPO_URL}/blob/main/${file}`}
              className="block border-b border-line px-1 py-5 text-ink transition-[padding] duration-200 first:border-t hover:pl-2.5"
            >
              <strong className="font-display text-xl font-[540]">{title}<span className="text-sm text-accent"> ↗</span></strong>
              <span className="mt-1 block text-sm leading-[1.55] text-ink-3">{note}</span>
            </a>
          ))}
        </nav>
      </Reveal>

      <div className="mt-[18px] grid grid-cols-2 gap-[18px] max-[980px]:grid-cols-1">
        <Reveal as="article" className="glass-card px-[clamp(26px,4vw,42px)] py-[clamp(30px,4vw,40px)]">
          <h2 className="font-display text-[27px] font-[540]">Built openly with AI help</h2>
          <p className="mt-4 text-[15.5px] text-ink-2">
            We'd rather say so plainly than leave anyone guessing, and the repository's{' '}
            <a className="text-link" href={`${REPO_URL}/blob/main/CONTRIBUTORS.md`}>contributors page</a>{' '}
            carries the full credit.
          </p>
          <ul className="mt-5 grid gap-4 text-[15.5px] text-ink-2">
            <li>
              <strong className="text-ink">Hassan Bro (Muse, by Meta)</strong> designed and implemented
              v0.0.1 and v0.2.0 under Adil's direction - the studio-canvas interface, the Rust core,
              terminal, Git, previews, performance work, tests and documentation - and studied VS Code
              and RSCode to write the autosave and preview specification.
            </li>
            <li>
              <strong className="text-ink">Codex</strong> implemented the 0.3.0 round from that
              specification: crash recovery, guarded autosave, atomic saves, conflict handling, and
              the preview work. Adil also fixes trial errors through Codex as he finds them.
            </li>
          </ul>
          <p className="mt-5 text-[15.5px] text-ink-2">
            AI doesn't hold copyright here and doesn't make product decisions. Adil reviews, tests, and
            owns everything that ships.
          </p>
        </Reveal>

        <Reveal as="article" className="glass-card px-[clamp(26px,4vw,42px)] py-[clamp(30px,4vw,40px)]">
          <h2 className="font-display text-[27px] font-[540]">Standing on good work</h2>
          <p className="mt-4 text-[15.5px] text-ink-2">
            Velora isn't a fork, and no editor code was copied into it. Two open-source projects still
            deserve thanks for what they taught us:
          </p>
          <ul className="mt-5 grid gap-4 text-[15.5px] text-ink-2">
            <li>
              <a className="text-link" href="https://github.com/microsoft/vscode"><strong className="text-ink">Visual Studio Code</strong></a>{' '}
              (Microsoft, MIT) - a decade of getting autosave, hot-exit backup, conflicts and preview
              scroll sync right. Velora's editor engine is Monaco, which comes from this project.
            </li>
            <li>
              <a className="text-link" href="https://github.com/rokartur/rscode"><strong className="text-ink">RSCode</strong></a>{' '}
              (Artur Rok, Apache-2.0) - proof that those behaviours work in a Rust-native editor, and an
              honest lesson in what extension compatibility really costs.
            </li>
          </ul>
          <p className="mt-5 text-[15.5px] text-ink-2">
            Built with Tauri 2, Rust, React, TypeScript, Tailwind CSS v4, Zod, Monaco, xterm.js,
            portable-pty, marked and DOMPurify. Fraunces, Inter and JetBrains Mono carry the type.
          </p>
        </Reveal>
      </div>

      <Reveal as="article" className="glass-card mt-[18px] px-[clamp(26px,5vw,60px)] py-[clamp(34px,5vw,52px)]">
        <p className="eyebrow">A true story</p>
        <h2 id="story" className="display text-[clamp(28px,3.6vw,40px)] leading-[1.12]">
          The evening Velora<br /><em>wouldn't close.</em>
        </h2>
        <div className="mt-6 grid max-w-[760px] gap-4 text-ink-2">
          <p>
            0.3.0's close handler was written carefully, because it had one job that mattered: when you
            click the X, flush the recovery copies first, then let the window go. Adil tried it that
            night and reported the result in plain words - the app was not closing.
          </p>
          <p>
            The handler wasn't wrong. It intercepted the X, it flushed the backups, and then it called
            Tauri's <code>destroy()</code> - which the app's capability file had never granted. Tauri's{' '}
            <code>core:default</code> doesn't include <code>core:window:allow-destroy</code>, so the call
            was silently denied. Worse, the code set its "closing" flag <em>before</em> the doomed call,
            so every later click returned early. Velora had protected the work perfectly and then refused
            to leave.
          </p>
          <p>
            The fix was small: grant the capability with a note explaining why, share one close helper
            between both paths, and make a failed destroy reset the flag and show an error instead of
            sticking forever. The same week, CI failed on Windows in a way that looked alarming and
            wasn't - two preview tests panicked with a socket reset (error 10054) because the test server
            closed the connection rudely. Flaky socket-close, not a broken feature. Both stories are here
            because they're what building software actually looks like, and a project that only publishes
            its victories is asking you to trust a highlight reel.
          </p>
        </div>
      </Reveal>

      <div className="mt-[18px] grid grid-cols-[1.15fr_1fr] gap-[18px] max-[980px]:grid-cols-1">
        <Reveal as="article" className="glass-card px-[clamp(26px,4vw,42px)] py-[clamp(30px,4vw,40px)]">
          <h2 className="font-display text-[27px] font-[540]">Contributing doesn't have to mean code</h2>
          <ol className="mt-5 grid list-decimal gap-3.5 pl-5 text-[15.5px] text-ink-2 marker:text-accent">
            <li><strong className="text-ink">Report something real.</strong> A bug with steps to reproduce, a Windows quirk nobody else could test, a design detail that feels off - open an issue.</li>
            <li><strong className="text-ink">Fix or build something.</strong> Fork, keep the change focused, open a pull request. Match what's there: Rust validates its inputs, Zod validates everything crossing into the interface, heavy panels load lazily, and anything unimplemented is labelled coming instead of faked.</li>
            <li><strong className="text-ink">Prove it.</strong> The build, <code>cargo check</code>, clippy with <code>-D warnings</code> and <code>cargo test</code> should pass, and new core behaviour deserves a test.</li>
            <li><strong className="text-ink">Add yourself</strong> to the contributors page in the same pull request, with a line about what you did.</li>
          </ol>
          <p className="mt-5 text-[15.5px] text-ink-2">
            Commits stay clean and meaningful - one per completed piece of work, written so the next person
            understands why, not just what. And if you've contributed and your name isn't on the page,
            that's an oversight, not a decision.
          </p>
        </Reveal>
        <Reveal as="article" className="glass-card px-[clamp(26px,4vw,42px)] py-[clamp(30px,4vw,40px)]">
          <h2 className="font-display text-[27px] font-[540]">Security, without theatre</h2>
          <p className="mt-4 text-[15.5px] text-ink-2">
            The core's rules are written down in the <Link className="text-link" to="/guide#core">guide</Link> and
            enforced in Rust: paths must resolve inside the open project, work is bounded, Git runs with
            explicit arguments, the preview server is loopback-only with a token in every URL. The known
            limitation is on the record too - the content security policy is still Tauri's scaffold
            default, worth tightening before wider distribution.
          </p>
          <p className="mt-4 text-[15.5px] text-ink-2">
            Found something? <a className="text-link" href={`${REPO_URL}/blob/main/SECURITY.md`}>SECURITY.md</a>{' '}
            routes reports through GitHub's private vulnerability reporting. There's no invented
            security@ address, because an address nobody reads would be worse than none.
          </p>
          <p className="mt-4 text-[15.5px] text-ink-2">
            This website keeps the same posture: no tracking, no account, and the only request it makes
            for you is asking GitHub what the latest release is. Release notes are escaped before they're
            rendered, so HTML in a changelog arrives as text.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
