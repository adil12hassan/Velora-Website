import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock, PageHead, PageTitle, Reveal, SOURCE_COMMANDS } from '../components/ui';

/* The guide is written from the repository's own README and the 0.3.0
   release - nothing here is invented, and anything unbuilt carries the
   same "coming" label the app itself uses. */

const TOC: [string, string][] = [
  ['getting-started', 'Getting started'],
  ['command-island', 'The command island'],
  ['shortcuts', 'Shortcuts'],
  ['editing', 'Editing & files'],
  ['terminal', 'Terminal & running code'],
  ['git', 'Git'],
  ['previews', 'Previews & browser'],
  ['autosave', 'Autosave & recovery'],
  ['settings', 'Settings & themes'],
  ['core', 'What the core enforces'],
  ['coming', 'Coming, honestly'],
];

const SHORTCUTS: [string, string][] = [
  ['Ctrl+K / Ctrl+Shift+P', 'Command palette'],
  ['Ctrl+P', 'Open a file by name'],
  ['Ctrl+Shift+F', 'Search the project'],
  ['Ctrl+S', 'Save'],
  ['Ctrl+W', 'Close the document'],
  ['Ctrl+B', 'Hide or show the project card'],
  ['Ctrl+`', 'Terminal'],
  ['F5 / Ctrl+F5', 'Run the current file (HTML previews in-app)'],
  ['F2', 'Rename in the tree'],
  ['Ctrl+J', 'Output'],
  ['Ctrl+,', 'Preferences'],
  ['Ctrl+O', 'Open a project'],
  ['Esc', 'Close whatever is floating'],
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Reveal as="section" className="glass-card min-w-0 px-[clamp(26px,4vw,44px)] py-[clamp(30px,4vw,42px)]">
      <h2 id={id} className="font-display text-[30px] font-[540] tracking-[-0.01em]">{title}</h2>
      <div className="prose-velora mt-4">{children}</div>
    </Reveal>
  );
}

export function Guide() {
  const [active, setActive] = useState('getting-started');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: '-15% 0px -70% 0px' },
    );
    TOC.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-page px-6 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Velora guide - the studio, piece by piece" />
      <PageHead
        eyebrow="Guide"
        lede={<>Everything here describes Velora as it really is today, drawn from the repository's own documentation and the 0.3.0 release. When something isn't built yet, it says <em>coming</em> - the same rule the app follows.</>}
      >
        The studio,<br /><em>piece by piece.</em>
      </PageHead>

      <div className="mt-[clamp(44px,6vw,68px)] grid grid-cols-[230px_1fr] items-start gap-10 max-[880px]:grid-cols-1">
        <aside className="sticky top-[110px] max-[880px]:static">
          <nav aria-label="Guide contents" className="glass-card p-3">
            <p className="px-3 pt-2 pb-2.5 text-[10.5px] font-[650] tracking-[0.2em] text-ink-3 uppercase">On this page</p>
            <ul className="grid gap-0.5 max-[880px]:grid-cols-2 max-[560px]:grid-cols-1">
              {TOC.map(([id, label]) => (
                <li key={id}>
                  <Link
                    to={`/guide#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={`block rounded-xl px-3 py-2 text-[14px] transition-colors ${active === id ? 'bg-glass-hover font-medium text-ink' : 'text-ink-2 hover:bg-glass-soft hover:text-ink'}`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="grid min-w-0 gap-[18px]">
          <Section id="getting-started" title="Getting started">
            <p>
              Velora is Windows first. If an installer is attached to the latest release, the{' '}
              <Link to="/download">download page</Link> will be offering it; otherwise the source
              build is four commands in PowerShell, and it gives you exactly the same app. You'll
              need Node.js 22 or newer, Rust with the MSVC toolchain, and Microsoft's C++ Build
              Tools - WebView2 is already on Windows 11.
            </p>
            <CodeBlock code={SOURCE_COMMANDS} />
            <p>
              The first run compiles the Rust core and Tauri itself, so give it a few minutes - it
              isn't stuck. If you'd rather run Velora live and pull changes as they land,{' '}
              <code>npm run tauri dev</code> is the last command instead. One thing worth knowing:
              a dev executable expects the dev server, and an installed copy won't auto-update after
              later pushes. Pulling and rebuilding is the update, for now.
            </p>
            <p>
              On first launch you'll meet the welcome screen: recent projects, a scratch note that
              lives inside Velora and survives restarts, and the start screen 0.3.0 added for
              getting into a project quickly. <strong>Open a project</strong> with the native folder
              picker (<kbd>Ctrl+O</kbd>) and the Rust core scans it, skipping <code>node_modules</code>,{' '}
              <code>.git</code>, <code>target</code>, <code>dist</code> and friends while honouring your
              root <code>.gitignore</code>. Scans are bounded - 16 levels, 20,000 entries - and if a
              project is large enough to hit a limit, Velora says the tree is partial rather than
              pretending it isn't.
            </p>
            <p>
              Two honest limits, so you don't discover them the hard way: <code>.gitignore</code>{' '}
              support covers the root file with plain names, folder names, anchored paths and
              wildcards, but not negations or nested ignore files. Binary and non-UTF-8 files are
              refused with a sentence explaining why, instead of opened as mojibake.
            </p>
          </Section>

          <Section id="command-island" title="The command island">
            <p>
              One pill, centred at the top, and everything starts there. <kbd>Ctrl+K</kbd> opens the
              command palette, <kbd>Ctrl+P</kbd> opens a file by name, and <kbd>Tab</kbd> moves
              between the two without closing anything. Fuzzy matching favours file names and word
              starts, so a few letters are usually enough - you rarely need the whole path.
            </p>
            <p>
              The rest of the room arranges itself around that habit. The <strong>project card</strong>{' '}
              holds your tree, project search and Git behind one segmented control, and all three stay
              mounted, so a search survives a glance at the tree. Open files are{' '}
              <strong>document pills</strong> rather than tabs - a coloured dot names the file family,
              an amber dot means unsaved, middle-click closes. The <strong>context card</strong>{' '}
              appears on the right only when it has something to say: real facts about the open file
              and an outline - functions, types, classes, constants, Markdown headings, TOML sections -
              that highlights where your cursor sits and jumps when you click it. The{' '}
              <strong>dock</strong> sits centred at the bottom with a little light under whatever is open.
            </p>
            <p>
              <kbd>Ctrl+Shift+F</kbd> searches the whole project in Rust, with case sensitivity when
              you want it, matches grouped by file, the real timing shown in the card, and a click that
              lands you on the exact line and column. Search reads text files up to 1 MB and returns at
              most 500 matches, because bounded work is fast work.
            </p>
          </Section>

          <Section id="shortcuts" title="Shortcuts">
            <div className="table-scroll">
              <table>
                <thead><tr><th>Keys</th><th>Action</th></tr></thead>
                <tbody>
                  {SHORTCUTS.map(([keys, action]) => (
                    <tr key={keys}><td><kbd>{keys}</kbd></td><td>{action}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              Monaco keeps its own editing keys, so <kbd>Ctrl+F</kbd>, <kbd>Alt+↑</kbd>/<kbd>↓</kbd>,
              multi-cursor and the rest behave the way your fingers already expect. Velora only claims
              the keys that belong to the studio around the editor.
            </p>
          </Section>

          <Section id="editing" title="Editing & files">
            <p>
              The editor is Monaco, offline, with its language workers inside the app - TypeScript,
              JavaScript, Rust, Python, Go, Java, Kotlin, Swift, C, C++, C#, PHP, HTML, CSS, Markdown,
              JSON, TOML, YAML, SQL, PowerShell, Dockerfiles and more. Text files up to 5 MB open;
              beyond that Velora declines rather than struggling.
            </p>
            <p>
              Files work the VS Code way, because that part was worth keeping. New file and new folder
              land <strong>inside whatever's selected</strong> in the tree - inside a selected folder,
              beside a selected file - typed in place at the right indentation. Nested paths like{' '}
              <code>src/lib/util.ts</code> create their folders along the way. <kbd>F2</kbd> renames
              inline, delete asks for a real confirmation, and the right-click menu is glass like
              everything else.
            </p>
            <p>
              Unsaved work shows an amber dot in the pill, the tree and the save button. Closing a dirty
              document, or opening another project over the top of one, asks you first. And{' '}
              <kbd>Ctrl+J</kbd> opens the output log: what Velora has actually done this session, with
              times and timings, if you ever want to check its story.
            </p>
          </Section>

          <Section id="terminal" title="Terminal & running code">
            <p>
              <kbd>Ctrl+`</kbd> opens a real pseudo-terminal - ConPTY on Windows, PowerShell by
              default, your project as the working directory. Sessions are pills, colours stay intact,
              and shells keep running while the card is hidden, so a dev server doesn't die because you
              wanted the editor back. When a server prints its localhost address, Velora offers to open
              it in the browser card.
            </p>
            <p>
              <kbd>F5</kbd> runs the file in front of you. Velora saves first, checks the toolchain is
              really installed, and runs the right command in the terminal: Node, a local{' '}
              <code>tsx</code> or <code>ts-node</code> for TypeScript, Python, <code>cargo run</code> or
              a lone <code>rustc</code>, Go, Java, PHP, PowerShell, and a simple single-file compile for
              C and C++. HTML doesn't run in a terminal, of course - it previews in the app instead.
            </p>
            <p>
              Proper C++ configuration - include paths, build tasks, a debugger - is{' '}
              <span className="coming-badge">coming</span> and planned properly, because the single-file
              compile is honest about being exactly that.
            </p>
          </Section>

          <Section id="git" title="Git">
            <p>
              The Git card acts; it doesn't just report. Stage and unstage per file or all at once,
              discard with a confirmation, commit, switch and create branches, initialise a repository,
              and pull and push with Git's own output shown rather than paraphrased. Diffs are
              side-by-side, so you can see what you're about to commit before you commit it.
            </p>
            <p>
              Underneath, Velora runs <strong>your system Git</strong> with explicit arguments - never a
              shell string built from input - with pathspecs validated and credential failures explained
              instead of hanging. That's why Git needs to be on your PATH: no Git, no Git card, and
              Velora says so.
            </p>
            <p>
              GitHub sign-in and pull requests inside the app are <span className="coming-badge">coming</span>.
              Push and pull already work through your own Git credentials; the account-shaped parts are
              a later round.
            </p>
          </Section>

          <Section id="previews" title="Previews & browser">
            <p>
              <strong>Markdown</strong> previews in Velora's own type, with source, split and preview
              modes. The HTML is sanitised, so a README from someone else's repository can't run script
              in your editor, and relative images resolve through a localhost preview server. Since
              0.3.0 the preview syncs with the source <strong>by line</strong> rather than by
              proportion, which is the difference between roughly-there and actually-there.
            </p>
            <p>
              <strong>HTML</strong> previews with its CSS, JavaScript and images, and reloads{' '}
              <strong>in place</strong> on save - an injected live-reload rather than a remounted frame -
              so your scroll position and page state survive the edit. Bounded request logs show what
              the preview server actually served, which settles most "why is this image missing"
              questions in seconds.
            </p>
            <p>
              The <strong>in-app browser</strong> understands a bare port number, because{' '}
              <code>5173</code> is what you meant. A site that refuses to be framed gets a plain
              explanation and an "open externally" button rather than a blank card. The preview server
              binds 127.0.0.1 only, with an unguessable token in every URL and the same
              inside-the-project rule as everything else.
            </p>
          </Section>

          <Section id="autosave" title="Autosave & recovery">
            <p>
              This was 0.3.0's whole point: closing Velora, crashing it, or editing a file someone else
              touched should never cost you work. The behaviour was studied from how VS Code and RSCode
              do it - the behaviour, not the code - and implemented Velora's way.
            </p>
            <ul>
              <li><strong>Hot-exit backup comes first, and it isn't optional.</strong> Dirty buffers back themselves up about a second after you stop typing, whatever your settings say. Close the window, lose power, crash - the next launch offers the work back exactly as you left it.</li>
              <li><strong>Autosave is guarded and off by default.</strong> When you turn it on, delay-based autosaves never reformat under your cursor, because an editor that moves your code while you're reading it has misunderstood the job.</li>
              <li><strong>Saves are atomic.</strong> The core writes beside the file and replaces it, so a crash mid-write can't leave you with half a file. Original line endings are preserved.</li>
              <li><strong>Conflicts get a choice, not a casualty.</strong> When a file changes on disk underneath you, the save blocks and you choose - Compare, Overwrite or Revert. Velora never resolves that one silently.</li>
            </ul>
            <p>
              There's a true story attached to this feature, and it's on the{' '}
              <Link to="/about#story">open source page</Link>: for one evening, the new close handler
              was so careful about flushing recovery copies that Velora wouldn't close at all.
            </p>
          </Section>

          <Section id="settings" title="Settings & themes">
            <p>
              <kbd>Ctrl+,</kbd> opens preferences, and every preference does something: light, accent,
              code size, wrapping, line numbers, minimap, the context card. They persist immediately -
              there's no Apply button, because there's nothing to apply them to later. 0.3.0 added
              zoom and a monochrome theme picker to the same room.
            </p>
            <p>
              Two lights carry the design. <em>Evening</em> is deep ink with aurora colour, the one this
              site wears. <em>Morning</em> is warm paper with soft colour, for daylight and for people
              who simply prefer it. Four accents - Iris, Champagne, Jade and Rose - tint either light
              without redesigning it.
            </p>
            <p>
              Typography isn't configurable into oblivion, and that's deliberate: Fraunces handles
              headings and the welcome screen, Inter handles the interface, JetBrains Mono handles code
              with ligatures on. All three ship inside the app, so nothing about how Velora looks depends
              on a network request. Motion is short and physical throughout, and it respects{' '}
              <code>prefers-reduced-motion</code>.
            </p>
          </Section>

          <Section id="core" title="What the core enforces">
            <p>
              React never touches the filesystem. Scanning, reading and writing files, searching across a
              tree and asking Git where things stand all run natively in Rust, on Tauri's async runtime
              so the window never freezes while a large project is read. Velora doesn't even ship Tauri's
              general filesystem plugin - the folder picker is the only plugin in the app, because every
              disk operation should go through a checked command.
            </p>
            <ul>
              <li><strong>A path must resolve inside the open project.</strong> Targets are canonicalised before they're compared with the canonical root, so <code>..</code> and symlinks don't provide a way out. New files check their nearest existing ancestor before creating anything.</li>
              <li><strong>Work is bounded.</strong> Scans stop at 16 levels and 20,000 entries, search reads text up to 1 MB and returns at most 500 matches, the editor opens text up to 5 MB. Symlinks are skipped outright, since they're how scans loop forever.</li>
              <li><strong>Boundaries are validated on both sides.</strong> Rust validates its inputs; the interface parses every IPC response and every stored preference with Zod before trusting it. This website does the same with GitHub's answers, for the same reason.</li>
              <li><strong>No account, no telemetry.</strong> The only network requests Velora makes are ones you asked for - a page in the browser card, a badge in a README, a <code>git pull</code>.</li>
            </ul>
            <p>
              One limitation stays on the record rather than in a footnote: the content security policy
              is still Tauri's scaffold default, and it's worth tightening before Velora is distributed
              widely. The repository's <a href="https://github.com/adil12hassan/velora-ide/blob/main/SECURITY.md">security policy</a> says
              how to report anything you find.
            </p>
          </Section>

          <Section id="coming" title="Coming, honestly">
            <p>
              Extensions are the next big step - Velora's own small API, because studying RSCode showed
              exactly what reusing another editor's extension host costs, and it isn't worth it. Proper
              C++ configuration travels with that round.
            </p>
            <ul>
              <li>Language servers, for real diagnostics and go-to-definition</li>
              <li>GitHub sign-in and pull requests</li>
              <li>File watching, so the tree refreshes itself</li>
              <li>Split editing - two sheets on the canvas</li>
              <li>Find-and-replace across a project</li>
            </ul>
            <p>
              None of these are drawn in the interface as if they work, and none are described here as if
              they do. When they land, they'll arrive in a release with notes, and this guide will have
              something new that's true to say.
            </p>
          </Section>
        </div>
      </div>
    </div>
  );
}
