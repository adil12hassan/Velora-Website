# Velora - the website

The official site for [Velora](https://github.com/adil12hassan/velora-ide),
ARQYON Tech's desktop IDE. React, TypeScript, Vite, Tailwind CSS v4, React
Router and Lenis - the same stack family as the app itself, so working on the
site feels like working on Velora.

This replaces the first plain-HTML version. The design, the wording that
earned its place, and above all the GitHub connection carried over intact;
what changed is the shape underneath: real pages, one shared data layer, and
Zod at the boundary.

## How you update the site

Short version: **you don't.**

Publish a GitHub release and attach the Windows installer to it, and the site
updates itself - the version, the date, every download button, the file sizes
and the release notes all come from that release. There is no version number
to remember to edit here, which means there's no version number here to
forget.

That's the whole arrangement:

1. `npm run tauri build` in the Velora repo.
2. Publish the release on GitHub with your notes.
3. Attach the installer - ideally both the NSIS `…-setup.exe` and the `.msi`,
   though either one alone works.

Within half an hour at the very most (usually immediately - see the cache
below), every visitor sees a real **Download Velora vX.Y.Z for Windows**
button with its size, in the navigation, the hero, the download page and the
closing. Until an installer exists, the site says so plainly, links to the
release, and gives the source build instead of showing a button that goes
nowhere. v0.3.0 currently has no assets attached, so that's the state you'll
see today - and it's a designed state, not a broken one.

## The pages

| Route | What it holds |
| --- | --- |
| `/` | The front door: hero with the real app screenshot and live download, then a card for each room with links onward. |
| `/design` | The studio canvas itself - command island, pills, cards, sheet, dock, typefaces and lights. |
| `/features` | What works today, plus what's coming and not pretended at. |
| `/performance` | The three measured numbers, where the speed comes from, and what we won't claim yet. |
| `/download` | The live latest release, installer buttons with sizes when they exist, everything attached to the release, checksums when GitHub provides them, platforms honestly sequenced, the source build, requirements, and setup .exe versus MSI. |
| `/releases` | Every GitHub release with its full notes, date and installers, rendered safely. Nothing here is maintained by hand. |
| `/guide` | One route with a sticky contents card: getting started, the command island, shortcuts, editing, terminal and running code, Git, previews and browser, autosave and recovery, settings and themes, what the core enforces. Real content only, from the repo's own documentation. |
| `/about` | ARQYON Tech and Adil, the honest AI assistance credit, the good work Velora stands on, the evening the app wouldn't close, contributing, security and the licence. |
| `*` | A 404 in the same language. Nothing floats there. |

## How the GitHub connection works

`src/lib/github.ts` is the site's one data layer, and
`src/lib/releases.tsx` shares its answer with every page through context, so
navigating never refetches and the nav can never disagree with the hero. On
first load it asks GitHub's public API two questions:

| Request | What it fills in |
| --- | --- |
| `GET /repos/adil12hassan/velora-ide/releases/latest` | Every download button, the version and date wherever they appear |
| `GET /repos/adil12hassan/velora-ide/releases?per_page=100` | The Releases page - all of them, notes and all |

No token, no backend, no account. The repository is public, so the visitor's
browser can ask GitHub directly. The responses go through Zod schemas before
the page trusts them, the way Velora itself parses every answer its Rust core
sends - GitHub is an external system too. The schemas are defensive rather
than strict: fields GitHub may omit get honest defaults, unknown fields are
dropped, drafts don't exist as far as visitors are concerned, and one
malformed entry can't sink the whole list.

### Choosing the installer

A Tauri build leaves several files beside each other, and only some of them
are downloads. The site picks in this order:

1. **The NSIS setup `.exe`** (`Velora_0.3.0_x64-setup.exe`) - what most people want.
2. **Any other `.exe`**, if that's what's there.
3. **The `.msi`**, which becomes the main button when it's the only installer,
   and the "MSI instead" button when a setup `.exe` exists too.

Signatures (`.sig`), updater metadata (`.json`) and similar files are never
offered as downloads, so adding Tauri's auto-updater later won't put a
`latest.json` button on the homepage. If both x64 and ARM64 builds ever
appear, x64 leads and the release page carries the rest. When GitHub attaches
a `digest` to an asset - it has started doing this, but not everywhere - the
download page shows that checksum. Only when it's real; never a placeholder.

### Release notes, rendered safely

Your notes are Markdown, and `src/lib/markdown.ts` holds the same deliberately
small renderer the plain-HTML site used: headings, bold and italic, lists,
links, inline code, fenced code blocks, quotes, rules and simple tables.
Everything is HTML-escaped *first*, and only then does it recognise Markdown
shapes - so raw HTML in a release body can never reach the page as HTML. That
escape-first order is the security argument for the one
`dangerouslySetInnerHTML` on this site. Links must be `http(s)`, and images
become their alt text rather than remote pixels.

Write your notes the way you already write them. They'll look right here
without any special effort.

### When GitHub can't be reached

The site is built to stay honest rather than go blank:

- **A cache, first.** Answers live in `localStorage` for 30 minutes, which
  keeps the site well inside GitHub's unauthenticated rate limit (60 requests
  an hour per visitor) no matter how often someone reloads. The cached copy
  goes through the same Zod validation as a live answer, because
  localStorage isn't a trusted source either.
- **Stale beats nothing.** If GitHub is unreachable or rate-limited, the last
  answer the browser saw is used, however old it is.
- **A static fallback underneath.** `FALLBACK` in `github.ts` carries the real
  releases - v0.3.0, v0.2.0, v0.0.1, with real dates and links - so the first
  paint already tells the truth, and a visit where GitHub never answers still
  reads correctly on every page.

The one thing worth doing by hand, once in a while, is refreshing that
fallback if the latest version moves a long way past v0.3.0. It's only what a
visitor sees when GitHub is down, but it shouldn't be ancient.

**The cache caveat, said plainly:** after you attach an installer, a visitor
who opened the site in the previous half hour may keep seeing the old answer
until their cache expires. That's the trade for never hitting GitHub's rate
limit, and it's worth it - but if you're checking your own release and the
button hasn't appeared, a private window will show you the truth immediately.

## Running it locally

Node 22 or newer, then in PowerShell:

```powershell
npm install
npm run dev
```

Vite prints a localhost address; open it and you're looking at the real site,
live GitHub connection included. `npm run build` typechecks with strict
TypeScript and builds to `dist/`, and `npm run preview` serves that build
exactly as a host would - worth doing before a deploy, since it's the closest
thing to production that runs on your machine.

To see the download button before a real installer exists, don't fake a
release. The logic is small pure functions - `pickInstallers`,
`markdownToHtml`, `tidyRelease` - so you can hand them a release object with
assets and watch what comes back. The screenshots from the rebuild did it the
other way: a test harness intercepted the API response outside the shipped
code. Either way, nothing simulated ever lives in `src/`.

## Deploying: GitHub, then Vercel from GitHub

This folder is meant to be its own repository (something like
`adil12hassan/velora-website`), with Vercel deploying from GitHub rather than
from anyone's laptop. Once the repo exists and this folder is pushed:

1. In Vercel, **Add New → Project**, then import the GitHub repository.
2. Vercel should detect **Vite** on its own. If it asks: framework preset
   **Vite**, build command `npm run build`, output directory `dist`, root
   directory left as the repository root. No environment variables - the site
   has no secrets and needs none.
3. Deploy. From then on, every push to `main` deploys itself, and every pull
   request gets a preview URL.

`vercel.json` already carries the parts Vercel can't guess: the SPA rewrite
(so `/guide` works when someone opens it directly or refreshes there, instead
of 404ing), a week's caching for `public/assets/`, and a few security headers.
Vite fingerprints the built JS and CSS, so those can cache forever safely.

One thing to set after the first deploy: the social image uses a root-relative
path (`/assets/velora-social.jpg`), which most platforms resolve fine, but a
few link-preview scrapers insist on a full URL. Once the site has its final
domain, making `og:image` and `twitter:image` absolute in `index.html` takes
thirty seconds and removes the doubt. The comment in that file says the same.

A note on what a React site trades away, since the old one didn't: with
JavaScript off entirely, visitors get a short honest message and links to the
repository and releases, not the full pages. That's the cost of the pages and
the motion, and the `<noscript>` block in `index.html` is where it lives.

## What's here

```
index.html              head, social cards, fonts, the noscript truth
src/
  main.tsx              router and the releases provider
  index.css             Tailwind v4 tokens, the aurora canvas, glass, prose
  lib/
    github.ts           the data layer: schemas, cache, fallback, installer picking
    releases.tsx        one shared answer for every page
    markdown.ts         the escape-first release-notes renderer
  components/
    Layout.tsx          floating nav island, footer, Lenis and anchor rules
    ui.tsx              reveals, download buttons in both states, code blocks
  pages/                Home, Design, Features, Performance, Download, Releases, Guide, About, NotFound
public/assets/
  velora.svg            the Velora mark (folded V, orbit ring, amber spark)
  velora-app.webp/.jpg  the real desktop app (WebP with a JPEG fallback)
  velora-app-800.webp   the same screenshot, sized for phones
  velora-social.jpg     1200×630, for link previews
vercel.json             SPA rewrite, caching, security headers
```

## A few decisions worth knowing

- **The design is Velora's, not a template's.** The palette comes from the
  app's own design system - deep ink, iris/rose/jade/champagne aurora, fine
  grain, frosted glass with large radii - and lives in `index.css` as Tailwind
  v4 theme tokens, so `bg-canvas` and `text-jade` mean what they mean in the
  app. Layout lives in utilities in the components; custom CSS remains only
  where utilities would be worse: the canvas, glass, and the prose that
  release notes render into.
- **Lenis is kept gentle.** A page that glides a little and settles, not a page
  that performs. Reduced motion means no smooth scroll at all - and no reveals,
  no drifting aurora - while a route change lands at the top and a hash lands
  on its target with room for the floating nav. Touch scrolling is left alone,
  because it already feels right.
- **One real screenshot, and no fake ones.** The hero shows the actual desktop
  app. Feature visuals are built from the design language in JSX instead -
  glass cards, a terminal with generic commands, a recovery card. Nothing
  claims to be a screenshot when it isn't. When you'd like more real shots (the
  editor with a project open would be the best one), drop them in
  `public/assets/` and they'll fit right in.
- **Only measured numbers.** The performance section carries the 0.2.0 figures
  and no others: 31 ms from 473, 295 ms worst-case search from 799, initial
  JavaScript down 91%. If a number hasn't been measured, it isn't on the site -
  which is also why there's no minimum-spec table on the download page.
- **Platforms, plainly.** Windows now, Linux next, macOS when the project can
  carry Apple's Developer cost. No greyed-out buttons pretending otherwise.
- **No tracking.** The only request the site makes for a visitor is asking
  GitHub for the latest release. Type comes from Google Fonts (Fraunces, Inter,
  JetBrains Mono - Velora's three typefaces); self-hosting them later is a
  small, worthwhile change if you'd rather the site talk to nobody at all.
- **Dependencies stay minimal:** react, react-dom, react-router-dom, lenis,
  zod. Strict TypeScript, no `any`.

---

Built by **ARQYON Tech** - engineering intelligent, secure and scalable
digital solutions. MIT licensed, like Velora itself.
