import { Link } from 'react-router-dom';
import { PageHead, PageTitle, Reveal } from '../components/ui';
import { REPO_URL } from '../lib/github';

/* The changelog, condensed honestly from the repository's own
   CHANGELOG.md. The latest published release carries the badge;
   anything still in development would be labelled coming and never
   described as released. Installers and release notes live on
   /releases, read straight from GitHub - this page is the story of
   what changed in each version, in plain words. */

type Group = { label: string; items: string[] };

type Entry = {
  version: string;
  date: string;
  status: 'coming' | 'latest' | 'released';
  title: string;
  groups: Group[];
};

const ENTRIES: Entry[] = [
  {
    version: '0.3.6',
    date: 'In development',
    status: 'coming',
    title: 'Offline Git, a draggable terminal, and a simpler licence story',
    groups: [
      {
        label: 'Added',
        items: [
          'Local Git works signed out and offline: stage, commit, branch, merge, rebase, stash, discard, history and diffs need no sign-in and no network. Sign-in is only for push, pull, fetch and GitHub features. Signing in also survives an offline reopen - Velora remembers who is signed in instead of looking logged out when GitHub cannot be reached.',
          'Drag the terminal between the bottom panel and the editor area, like VS Code, with one header row and a close cross that is always visible on every session.',
        ],
      },
      {
        label: 'Changed',
        items: [
          'The licence changes to Apache 2.0 from v0.3.6, with a NOTICE file carrying the attribution that redistributors must preserve. The current v0.3.5 download is still MIT.',
          'Under the hood, the main interface file keeps splitting into smaller modules for speed and stability, and the road to v1.0.0 is now written down in the repository documentation.',
        ],
      },
      {
        label: 'Removed',
        items: [
          'TermTint is removed in v0.3.6: the terminal becomes simple and standard, and programs keep their own colours, the way npm and git colour their output in VS Code. The current v0.3.5 download still contains TermTint - this removal arrives with v0.3.6.',
        ],
      },
    ],
  },
  {
    version: '0.3.5',
    date: '24 December 2026',
    status: 'latest',
    title: 'Problems, formatting and file icons',
    groups: [
      {
        label: 'Added',
        items: [
          'VS Icons, a new official extension, installed and enabled by default: file and folder icons in the Explorer, on document pills and in the file palette. The artwork is a curated, unmodified subset of the vscode-icons project - 243 icons, bundled with the app and never downloaded. Credit to the vscode-icons contributors; the icons are CC BY-SA 4.0 and branded icons remain their owners\' copyright. Disabling the extension brings back the letter chips at once, with no restart.',
          'Format document on Alt+Shift+F, plus Format document and Format selection in the command palette. Formatting edits the buffer only and never saves. TypeScript, JavaScript, JSON, CSS, SCSS, Less and HTML use Monaco\'s bundled formatters; Rust goes through your system rustfmt. A language with no formatter yet says so plainly.',
          'A Problems tab in the bottom panel, on the same header line as Output and Terminal. Real diagnostics for the files you have open, grouped by file, with error and warning counts and Ctrl+Shift+M to open or hide it. Clicking a problem jumps to the exact spot.',
          'Check project: runs your project\'s own tools over the whole project into the same list - the locally installed TypeScript with tsc --noEmit (never npx) and cargo check. Fixed commands only, bounded, with a cancel button. It is not a language server; results are as fresh as the last check.',
          'A terminal stack: with two or more terminals, a vertical list down the right side shows one row per session. Click to switch, close just that session, or add a new one. It works in the bottom panel and in the editor area.',
          'Indentation follows your project\'s root .editorconfig where it speaks, and the new Tab size preference everywhere else. Ctrl+G goes to a line and Alt+Z toggles word wrap.',
        ],
      },
      {
        label: 'Changed',
        items: [
          'A new Velora mark: a V made of two frosted-glass panels, iris violet and jade, over a small amber cursor point on a deep ink tile. It replaces the ribbon mark in the app and every app icon is generated from it.',
          'The Explorer no longer shows .git at all - not at the project root, not nested. node_modules and the other heavy folders still show dimmed and load one level at a time.',
        ],
      },
    ],
  },
  {
    version: '0.3.4',
    date: '23 December 2026',
    status: 'released',
    title: 'TermTint, a movable terminal, and a calmer dev loop',
    groups: [
      {
        label: 'Added',
        items: [
          'TermTint colours are now the terminal default, ported to Rust with credit to Hasher Amin under its MIT licence. New terminals show a coloured welcome, F5 shows an accent run banner, and shell exit lines are green or red. Preferences can turn it off; your shell input and program output are never rewritten.',
          'The terminal can live in the editor area, full height, and move back to the bottom panel. Sessions, running processes and scrollback survive the move both ways - nothing restarts.',
        ],
      },
      {
        label: 'Changed',
        items: [
          'Launch is lighter: Search, Git, Extensions and the previews load on first use instead of at startup.',
          'The bundle is about 9 MB smaller, with the same fonts on screen.',
        ],
      },
      {
        label: 'Fixed',
        items: [
          'Velora no longer reloads itself during ordinary work in dev, and the dev start check now heals a stale or downgraded Monaco install instead of failing on worker imports.',
          'Reopening Velora no longer signs you out of GitHub when the sign-in check fails for a passing reason. The saved token is deleted only when GitHub itself rejects it.',
          'Closing the last terminal now closes the bottom panel by itself, like VS Code.',
        ],
      },
    ],
  },
  {
    version: '0.3.3',
    date: '23 December 2026',
    status: 'released',
    title: 'Extensions, fonts, themes and session restore',
    groups: [
      {
        label: 'Added',
        items: [
          'Declarative extensions: themes, fonts, snippets and language packs from a manifest, validated in the Rust core. Official ARQYON Tech extensions ship built in; your own work locally from a folder. No extension code runs, and there is no online marketplace yet - the panel says so.',
          'Official Fonts and Themes extensions: ten bundled code fonts and four themes, chosen on the extension page, in Preferences, or from the command palette.',
          'Session restore: launching Velora reopens the last project with open tabs, active file, cursor and scroll positions. Inactive tabs load lazily, so launch stays fast.',
          'One bottom panel for Terminal and Output, a file tree that shows everything including node_modules and binary files (dimmed and lazy where heavy), a resizable sidebar, and user documentation in the repository.',
        ],
      },
      {
        label: 'Security',
        items: [
          'Strict Content Security Policy, the project root held in Rust state, deletes that go to the Recycle Bin, and an in-app browser that cannot read the clipboard or call Tauri commands.',
        ],
      },
      {
        label: 'Removed',
        items: ['The scratch note is gone from the welcome screen, the dock and the command palette.'],
      },
    ],
  },
  {
    version: '0.3.2',
    date: '22 December 2026',
    status: 'released',
    title: 'Find and replace, and GitHub sign-in',
    groups: [
      {
        label: 'Added',
        items: [
          'Find and replace like VS Code, in the current file and across the project. Project replace previews every file, confirms before writing, writes atomically, and never touches a file open with unsaved changes.',
          'GitHub sign-in through the OAuth device flow: a code in Velora, approved on GitHub, no password in the app. The token lives in the operating system credential store only.',
          'Sign-in is required before committing or any GitHub action, enforced in the Rust core as well as the panel. Editing, terminal and previews are never gated.',
        ],
      },
    ],
  },
  {
    version: '0.3.1',
    date: '22 December 2026',
    status: 'released',
    title: 'Images, SVG preview and the rest of Git',
    groups: [
      {
        label: 'Added',
        items: [
          'Image files open in a read-only viewer with fit and zoom. Images above 25 MB are refused with a plain message.',
          'Live SVG preview with Source, Split and Preview views. Scripts inside an SVG never run.',
          'The rest of everyday Git: fetch, merge, rebase, stash, branch delete, history, remotes, and force-push with a lease behind a confirmation.',
        ],
      },
    ],
  },
  {
    version: '0.3.0',
    date: '21 December 2026',
    status: 'released',
    title: 'Your work survives',
    groups: [
      {
        label: 'Added',
        items: [
          'Crash recovery copies, per-document recovery prompts, and close-time backup flushing. Recovery copies stay separate from project files.',
          'Opt-in autosave, off by default. Manual save can trim trailing spaces and manage final newlines.',
          'Atomic saves, disk baseline checks, and compare, overwrite or revert when a file changes underneath you.',
          'Markdown preview that syncs with the source by line, and HTML preview that reloads in place on save.',
        ],
      },
    ],
  },
  {
    version: '0.2.0',
    date: '21 December 2026',
    status: 'released',
    title: 'The working parts',
    groups: [
      {
        label: 'Added',
        items: [
          'A real terminal, F5 to run the current file with honest toolchain detection, Git that acts, Markdown preview, an in-app browser with HTML preview, and VS Code-style file creation in the tree.',
        ],
      },
      {
        label: 'Changed',
        items: [
          'Speed, measured: project scan on a 12,001-file tree went from 473 ms to 31 ms, and the initial JavaScript fell by 91 percent as Monaco, terminal and previews learned to load lazily.',
        ],
      },
    ],
  },
  {
    version: '0.1.0',
    date: '21 December 2026',
    status: 'released',
    title: 'The first build',
    groups: [
      {
        label: 'Added',
        items: [
          'The studio canvas: aurora light over a deep backdrop, every surface floating as frosted glass. No activity bar, no tab strip, no status bar.',
          'A native Rust core that scans projects, reads and writes files with size and binary guards, searches a whole tree, and reads git status - with every path proven to be inside the open project.',
          'Monaco editing with offline workers, document pills, the command island, the project and context cards, preferences, recent projects, and CI on Ubuntu and Windows.',
        ],
      },
    ],
  },
];

function StatusBadge({ status }: { status: Entry['status'] }) {
  if (status === 'coming') {
    return (
      <span className="rounded-full border border-[rgba(238,194,127,0.5)] px-[11px] py-[3px] font-sans text-[10.5px] font-[650] tracking-[0.13em] text-amber uppercase">
        Coming - not released
      </span>
    );
  }
  if (status === 'latest') {
    return (
      <span className="rounded-full bg-jade px-[11px] py-[3px] font-sans text-[10.5px] font-[650] tracking-[0.13em] text-[#0c2a23] uppercase">
        Latest release
      </span>
    );
  }
  return null;
}

function EntryCard({ entry }: { entry: Entry }) {
  return (
    <Reveal
      as="article"
      className="glass-card grid grid-cols-[280px_1fr] gap-x-14 gap-y-6 p-[clamp(30px,4vw,46px)] max-[980px]:grid-cols-1 max-[980px]:gap-2"
    >
      <header>
        <p className="flex flex-wrap items-center gap-3 font-mono text-sm font-medium text-accent">
          v{entry.version}
          <StatusBadge status={entry.status} />
        </p>
        <h2 className="mt-3.5 mb-2.5 font-display text-[30px] leading-[1.15] font-medium tracking-[-0.01em]">
          {entry.title}
        </h2>
        <p className="text-sm text-ink-3">{entry.date}</p>
      </header>
      <div className="prose-velora min-w-0">
        {entry.groups.map((group) => (
          <div key={group.label}>
            <h4>{group.label}</h4>
            <ul>
              {group.items.map((item) => (
                <li key={item.slice(0, 48)}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export function Changelog() {
  return (
    <div className="mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Velora changelog - what changed in each version" />
      <PageHead
        eyebrow="Changelog"
        lede={
          <>
            What changed in each version, condensed from the repository's own changelog.
            The latest release is v0.3.5, out on 24 December 2026, and v0.3.6 is in
            development - labelled coming below, not released yet. Installers and full
            release notes live on the{' '}
            <Link className="text-link" to="/releases">releases page</Link>, read straight
            from GitHub.
          </>
        }
      >
        Every version,<br /><em>honestly labelled.</em>
      </PageHead>

      <div className="mt-[clamp(44px,6vw,68px)] grid gap-[18px]">
        {ENTRIES.map((entry) => (
          <EntryCard key={entry.version} entry={entry} />
        ))}
      </div>
      <p className="mt-[30px] text-center font-[550]">
        <a className="text-accent hover:text-[#c4b5fd]" href={`${REPO_URL}/blob/main/CHANGELOG.md`}>
          The full changelog, in the repository →
        </a>
      </p>
    </div>
  );
}
