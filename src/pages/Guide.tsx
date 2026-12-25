import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { CodeBlock, PageHead, PageTitle, Reveal, SOURCE_COMMANDS } from '../components/ui';

/* The guide is written from the repository's own documentation and the
   current release, v0.3.5 - nothing here is invented. Anything unbuilt
   carries the same "coming" label the app itself uses. */

const TOC: [string, string][] = [
  ['getting-started', 'Getting started'],
  ['command-island', 'The command island'],
  ['shortcuts', 'Shortcuts'],
  ['editing', 'Editing & files'],
  ['terminal', 'Terminal & running code'],
  ['git', 'Git'],
  ['previews', 'Previews & browser'],
  ['autosave', 'Autosave & recovery'],
  ['settings', 'Settings, fonts & themes'],
  ['extensions', 'Extensions'],
  ['core', 'What the core enforces'],
  ['coming', 'Coming, honestly'],
];

const SHORTCUTS: [string, string][] = [
  ['Ctrl+K / Ctrl+Shift+P', 'Command palette'],
  ['Ctrl+P', 'Open a file by name'],
  ['Ctrl+Shift+F', 'Search the project'],
  ['Ctrl+F / Ctrl+H', 'Find, and find and replace, in the file'],
  ['Ctrl+S', 'Save'],
  ['Ctrl+W', 'Close the document'],
  ['Ctrl+B', 'Hide or show the project card'],
  ['Ctrl+`', 'Show or hide the terminal'],
  ['Ctrl+Shift+`', 'New terminal'],
  ['F5 / Ctrl+F5', 'Run the current file (HTML previews in-app)'],
  ['F2', 'Rename in the tree'],
  ['Ctrl+J', 'Bottom panel - Terminal and Output'],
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
    <div className="mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Velora guide - the studio, piece by piece" />
      <PageHead
        eyebrow="Guide"
        lede={<>Everything here describes Velora as it really is today, drawn from the repository's own documentation and the current release, v0.3.5. Anything not built yet is labelled <em>coming</em> - the same rule the app follows.</>}
      >
        The studio,<br /><em>piece by piece.</em>
      </PageHead>

      <div className="mt-[clamp(44px,6vw,68px)] grid grid-cols-[230px_1fr] items-start gap-10 max-[880px]:grid-cols-1">
        <aside className="sticky top-[110px] max-[880px]:static">
          <nav aria-label="Guide contents" className="glass-card p-3">
            <p className="px-3 pt-2 pb-2.5 text-[10.5px] font-[650] tracking-[0.2em] text-ink-3 uppercase">On this page</p>
            <ul className="grid gap-0.5 max-[880px]:grid-cols-2">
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
              On first launch you'll meet the welcome screen and your recent projects.{' '}
              <strong>Open a project</strong> with the native folder picker (<kbd>Ctrl+O</kbd>) and
              the Rust core scans it. The tree shows everything - <code>node_modules</code>,
              gitignored folders and binary files included - with ignored and heavy entries dimmed
              and loaded one level at a time when expanded, so opening a project stays fast.
              Search, replace and the file palette still skip ignored files. Scans are bounded -
              16 levels, 20,000 entries - and if a project is large enough to hit a limit, Velora
              says the tree is partial rather than pretending it isn't. Since v0.3.5, the
              Explorer does not show <code>.git</code> at all.
            </p>
            <p>
              After that, Velora remembers where you were. Launching it reopens the last project
              with your open tabs, active file, cursor and scroll positions, sidebar and bottom
              panel - and inactive tabs load lazily, only when you first open them, so launch
              stays quick. Close project makes the next launch start on the welcome screen.
            </p>
            <p>
              Two honest limits, so you don't discover them the hard way: <code>.gitignore</code>{' '}
              support covers the root file with plain names, folder names, anchored paths and
              wildcards, but not negations or nested ignore files. Binary and non-UTF-8 files are
              refused with a sentence explaining why, instead of opened as mojibake - images are
              the exception, and they open in a viewer.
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
              holds your tree, project search, Git and extensions behind one segmented control, so a
              search survives a glance at the tree. Open files are{' '}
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
              most 500 matches, because bounded work is fast work. Replace across the project works
              the careful way: a preview of how many replacements in how many files, each file
              included or left out, a confirmation before anything is written, atomic writes - and a
              file open with unsaved changes is named and skipped, never touched.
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
              the keys that belong to the studio around the editor. New in v0.3.5:{' '}
              <kbd>Alt+Shift+F</kbd> formats the document, <kbd>Ctrl+Shift+M</kbd> opens Problems,{' '}
              <kbd>Ctrl+G</kbd> goes to a line and <kbd>Alt+Z</kbd> toggles word wrap.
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
              inline, delete asks for a real confirmation and sends the file to the Recycle Bin
              rather than destroying it, and the right-click menu is glass like everything else.
              The sidebar itself resizes by dragging its edge and collapses with <kbd>Ctrl+B</kbd>.
            </p>
            <p>
              Unsaved work shows an amber dot in the pill, the tree and the save button. Closing a dirty
              document, or opening another project over the top of one, asks you first. And{' '}
              <kbd>Ctrl+J</kbd> toggles the bottom panel, where the Output tab is the session log:
              what Velora has actually done, with times and timings, if you ever want to check its
              story. Since v0.3.5, a Problems tab joins Output and Terminal on the same header
              line, with live diagnostics for open files and a Check project button that runs your
              project's own TypeScript and cargo checks into the same list.
            </p>
          </Section>

          <Section id="terminal" title="Terminal & running code">
            <p>
              <kbd>Ctrl+`</kbd> opens a real pseudo-terminal - ConPTY on Windows, PowerShell by
              default, your project as the working directory. Sessions are pills, colours stay intact,
              and shells keep running while the panel is hidden, so a dev server doesn't die because you
              wanted the editor back. <kbd>Ctrl+Shift+`</kbd> always opens a brand-new terminal, and
              closing the last one closes the panel by itself. When a server prints its localhost
              address, Velora offers to open it in the browser card.
            </p>
            <p>
              In the current v0.3.5 download, new terminals wear <strong>TermTint</strong> colours
              by default - a coloured welcome and palette, an accent banner when F5 runs, green or
              red exit lines - ported to Rust with credit to Hasher Amin under its MIT licence, and
              Preferences can turn it off. TermTint is removed in v0.3.6, which is in development
              and not released yet: the terminal becomes simple and standard, and programs keep
              their own colours, the way npm and git colour their output in VS Code. The terminal
              can also move into the editor area, full height, for long sessions, and back to the
              panel; sessions, processes and scrollback survive the move both ways. Since v0.3.5,
              two or more terminals get a vertical stack list down the right side, one row per
              session. Coming in v0.3.6: drag the terminal between the panel and the editor area,
              with one header row and a close cross that is always visible.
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
              discard with a confirmation, commit, switch, create and delete branches, initialise a
              repository, fetch, merge, rebase, stash, manage remotes, and pull and push with Git's
              own output shown rather than paraphrased. Force-push goes with a lease, behind a
              confirmation. A paused merge or rebase shows its conflicted files with Continue and
              Abort. Diffs are side-by-side, so you can see what you're about to commit before you
              commit it.
            </p>
            <p>
              Underneath, Velora runs <strong>your system Git</strong> with explicit arguments - never a
              shell string built from input - with pathspecs validated and credential failures explained
              instead of hanging. That's why Git needs to be on your PATH: no Git, no Git card, and
              Velora says so.
            </p>
            <p>
              <strong>GitHub sign-in is real.</strong> It uses GitHub's OAuth device flow - a code in
              Velora, approved on GitHub, no password in the app and no client secret - and the token
              lives in the operating system's credential store only. Signing out deletes it, and an
              already signed-in GitHub CLI is recognised too. In the current v0.3.5 download,
              sign-in is required before committing or any GitHub action, enforced in the Rust
              core as well as the panel; status, diffs, history and staging stay available
              signed-out, and editing, terminal and previews are never gated. Coming in v0.3.6,
              in development and not released yet: local Git works signed out and offline - stage,
              commit, branch, merge, rebase, stash and history need no login - and sign-in is only
              for push, pull, fetch and GitHub features. Signing in will also survive an offline
              reopen instead of looking logged out. The panel shows your profile and the commit identity this repository will
              use. Pull requests and issues inside the app are still{' '}
              <span className="coming-badge">coming</span>, built on this sign-in.
            </p>
          </Section>

          <Section id="previews" title="Previews & browser">
            <p>
              <strong>Markdown</strong> previews in Velora's own type, with source, split and preview
              modes. The HTML is sanitised, so a README from someone else's repository can't run script
              in your editor, and relative images resolve through a localhost preview server. The
              preview syncs with the source <strong>by line</strong> rather than by proportion,
              which is the difference between roughly-there and actually-there.
            </p>
            <p>
              <strong>Images</strong> - PNG, JPG, GIF, WebP, BMP, ICO, AVIF - open in a read-only
              viewer with fit and zoom, and their dimensions, format and size appear in the context
              card. Autosave and crash recovery never touch them, and anything above 25 MB is
              refused with a plain message. <strong>SVG</strong> gets Source, Split and Preview
              views that re-render as you edit; the preview renders through an image data URL, so
              scripts inside an SVG never run.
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
              Closing Velora, crashing it, or editing a file someone else touched should never cost
              you work. The behaviour was studied from how VS Code and RSCode do it - the behaviour,
              not the code - and implemented Velora's way.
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

          <Section id="settings" title="Settings, fonts & themes">
            <p>
              <kbd>Ctrl+,</kbd> opens preferences, and every preference does something: light, accent,
              code size, wrapping, line numbers, minimap, the context card, terminal colours (TermTint, in v0.3.5; removed in v0.3.6), zoom.
              They persist immediately - there's no Apply button, because there's nothing to apply
              them to later. Since v0.3.5, a Tab size preference joins them, for projects whose{' '}
              <code>.editorconfig</code> doesn't speak.
            </p>
            <p>
              Two lights carry the design. <em>Evening</em> is deep ink with aurora colour, the one this
              site wears. <em>Morning</em> is warm paper with soft colour, for daylight and for people
              who simply prefer it. Four accents - Iris, Champagne, Jade and Rose - tint either light
              without redesigning it. The Themes extension adds Aurora Dusk, Jade Studio, Champagne
              Evening and Rose Quartz on top.
            </p>
            <p>
              Code type is yours to choose from ten bundled free fonts - JetBrains Mono, Fira Code,
              Cascadia Code, Monaspace Neon, Geist Mono, Hack, IBM Plex Mono, Source Code Pro,
              Iosevka and Victor Mono - with live previews, a ligatures toggle and room for a custom
              system font name. They apply to editor and terminal, are remembered across restarts,
              and load lazily so launch stays fast. Fraunces handles headings and the welcome
              screen, Inter handles the interface. Everything ships inside the app, so nothing about
              how Velora looks depends on a network request. Motion is short and physical throughout,
              and it respects <code>prefers-reduced-motion</code>.
            </p>
          </Section>

          <Section id="extensions" title="Extensions">
            <p>
              Extensions are declarative: themes, fonts, snippets and language packs described by a{' '}
              <code>velora-extension.json</code> manifest, discovered and validated in the Rust
              core. No extension code runs. Permissions are declared in the manifest and shown in
              the sidebar before you trust anything, and an invalid extension reports why it did
              not load.
            </p>
            <p>
              The sidebar lists Installed and Available extensions with search, and clicking one
              opens its page in the editor sheet, like opening a file. Install, Uninstall, Disable
              and Enable live on that page, and so does selection - Select theme in Themes, Select
              font in Fonts. Official ARQYON Tech extensions ship built in, and your own are added
              by dropping a folder into the extensions folder; they work locally and are published
              nowhere. Uninstalling your own extension folder sends it to the Recycle Bin.
            </p>
            <p>
              There is no online marketplace yet, no download counts and no ratings, and the panel
              says so. Publishing is official-only: only ARQYON Tech releases official extensions,
              and anyone who wants theirs published requests it through a GitHub issue for review.
              Since v0.3.5, VS Icons is part of the official set, installed and enabled by default -
              file and folder icons in the Explorer, on document pills and in the file palette,
              from a curated subset of the vscode-icons project. Credit to the vscode-icons
              contributors; the icons are CC BY-SA 4.0 and branded icons remain their owners'
              copyright. Code extensions, running in a separate process behind Velora's own small
              API, are still <span className="coming-badge">coming</span>.
            </p>
          </Section>

          <Section id="core" title="What the core enforces">
            <p>
              React never touches the filesystem. Scanning, reading and writing files, searching across a
              tree and asking Git where things stand all run natively in Rust, on Tauri's async runtime
              so the window never freezes while a large project is read. Velora doesn't ship Tauri's
              general filesystem plugin, because every disk operation should go through a checked
              command.
            </p>
            <ul>
              <li><strong>A path must resolve inside the open project.</strong> Targets are canonicalised before they're compared with the canonical root, so <code>..</code> and symlinks don't provide a way out. New files check their nearest existing ancestor before creating anything.</li>
              <li><strong>Work is bounded.</strong> Scans stop at 16 levels and 20,000 entries, search reads text up to 1 MB and returns at most 500 matches, the editor opens text up to 5 MB. Symlinks are skipped outright, since they're how scans loop forever.</li>
              <li><strong>Boundaries are validated on both sides.</strong> Rust validates its inputs; the interface parses every IPC response and every stored preference with Zod before trusting it. This website does the same with GitHub's answers, for the same reason.</li>
              <li><strong>The project root is held in Rust.</strong> Commands no longer trust a root value sent by the interface, so the boundary cannot be talked around from the UI side.</li>
              <li><strong>Deletes are recoverable.</strong> Deleting a file or folder from the tree, and uninstalling a user extension, sends it to the Recycle Bin instead of destroying it.</li>
              <li><strong>No telemetry.</strong> The only network requests Velora makes are ones you asked for - a page in the browser card, a badge in a README, a <code>git pull</code>, or the GitHub sign-in check.</li>
            </ul>
            <p>
              The content security policy is strict, with Monaco workers, Tauri IPC, Markdown images,
              the localhost preview and the in-app browser kept working inside it. Pages in the
              in-app browser can no longer read the clipboard, and cannot call Tauri commands. The
              repository's <a href="https://github.com/adil12hassan/velora-ide/blob/main/SECURITY.md">security policy</a> says
              how to report anything you find.
            </p>
          </Section>

          <Section id="coming" title="Coming, honestly">
            <p>
              The honest list of what is not built yet. First, v0.3.6 is in development and
              not released yet: offline local Git, a draggable terminal with one header row,
              TermTint removed for a simple standard terminal, and the licence changing to
              Apache 2.0 from that version. The road from there to v1.0.0 is written down in
              the repository documentation. Beyond that, the app's own Upcoming button carries
              the same list, with no promised dates:
            </p>
            <ul>
              <li>Code extensions, running in a separate process behind Velora's own small, versioned API</li>
              <li>Language servers, for real diagnostics and go-to-definition</li>
              <li>Pull requests and issues inside Velora, built on GitHub sign-in</li>
              <li>Proper C++ configuration - include paths, build tasks, a debugger</li>
              <li>Split editing - two sheets on the canvas</li>
              <li>File watching, so the tree refreshes itself</li>
              <li>In-app updates, Linux then macOS, and code signing</li>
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
