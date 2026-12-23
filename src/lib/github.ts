/* ------------------------------------------------------------------ */
/*  The GitHub connection - the site's one data layer                  */
/*                                                                     */
/*  GitHub Releases is the single home for Velora's installer and     */
/*  release notes. This module reads it, so the download buttons,     */
/*  the versions and the changelog update themselves the moment a     */
/*  release is published. Nobody edits this site to ship a version.   */
/*                                                                     */
/*  Ported from the plain-HTML site's app.js, behaviour intact: a     */
/*  localStorage cache, a stale fallback when GitHub can't be         */
/*  reached, and the same installer picking. The one real upgrade     */
/*  is Zod at the boundary, the way Velora itself validates every     */
/*  response its Rust core sends - GitHub is an external system too,  */
/*  so its shape gets checked before the page trusts it.              */
/* ------------------------------------------------------------------ */

import { z } from 'zod';

export const REPO = 'adil12hassan/velora-ide';
export const REPO_URL = `https://github.com/${REPO}`;
const API = `https://api.github.com/repos/${REPO}`;
const CACHE_KEY = 'velora:github-releases:v3';
/* GitHub allows 60 unauthenticated API requests per hour per IP, and
   many visitors share one IP behind an ISP's NAT - Adil hit that limit
   on 23 Dec 2026 after a two-minute refresh shipped. So this layer is
   deliberately frugal: one request per check (the list alone, latest
   is derived from it), a fifteen-minute cache, conditional requests
   with the stored ETag (a 304 does not count against the limit), and
   a persisted backoff when GitHub says the limit is spent. No token
   ever ships in the frontend to raise the limit - that would hand
   every visitor a credential. */
const CACHE_MS = 15 * 60 * 1000; // fifteen minutes between routine checks
const MIN_FETCH_GAP_MS = 5 * 60 * 1000; // even a forced check waits this long
const DEFAULT_BACKOFF_MS = 15 * 60 * 1000; // when GitHub gives no reset time

/* Schemas are deliberately defensive: fields GitHub may omit or null
   get honest defaults, unknown fields are dropped, and a release with
   no tag is no release at all. One malformed entry never sinks the
   whole list - it's filtered out and the rest still render. */

const AssetSchema = z.object({
  name: z.string(),
  size: z.number().nonnegative().catch(0),
  browser_download_url: z.string(),
  /* GitHub has started attaching a "sha256:…" digest to release assets.
     It isn't on every asset yet, so the site shows a checksum only when
     this field really arrives - never a placeholder. */
  digest: z.string().nullish().catch(undefined),
  download_count: z.number().nonnegative().optional().catch(undefined),
});
export type ReleaseAsset = z.infer<typeof AssetSchema>;

const ReleaseSchema = z.object({
  tag_name: z.string().min(1),
  name: z.string().nullish().transform((v) => v ?? ''),
  html_url: z.string().catch(`${REPO_URL}/releases`),
  published_at: z.string().nullish().transform((v) => v ?? ''),
  created_at: z.string().nullish().transform((v) => v ?? ''),
  prerelease: z.boolean().catch(false),
  draft: z.boolean().catch(false),
  body: z.string().nullish().transform((v) => v ?? ''),
  assets: z.array(z.unknown()).catch([]),
});

export interface Release {
  tag_name: string;
  name: string;
  html_url: string;
  published_at: string;
  prerelease: boolean;
  body: string;
  assets: ReleaseAsset[];
}

export interface ReleaseData {
  latest: Release;
  releases: Release[];
}

/** Only ever hand the browser an https URL that came from GitHub. */
export function safeUrl(url: string, fallback: string): string {
  return /^https:\/\/[^\s"'<>]+$/.test(url) ? url : fallback;
}

export function tidyRelease(input: unknown): Release | null {
  const parsed = ReleaseSchema.safeParse(input);
  if (!parsed.success || parsed.data.draft) return null;
  const r = parsed.data;
  const assets = r.assets.flatMap((asset) => {
    const a = AssetSchema.safeParse(asset);
    return a.success && /^https:\/\//.test(a.data.browser_download_url) ? [a.data] : [];
  });
  return {
    tag_name: r.tag_name,
    name: r.name,
    html_url: safeUrl(r.html_url, `${REPO_URL}/releases`),
    published_at: r.published_at || r.created_at,
    prerelease: r.prerelease,
    body: r.body,
    assets,
  };
}

/* The cached copy goes through the same validation as a live answer -
   localStorage is not a trusted source either. */
const CachedSchema = z.object({
  at: z.number(),
  etag: z.string().nullish().catch(undefined),
  backoffUntil: z.number().catch(0),
  data: z.object({ latest: z.unknown(), releases: z.array(z.unknown()) }),
});

interface CacheEntry {
  at: number;
  etag?: string;
  backoffUntil: number;
  data: ReleaseData;
}

function readCache(): CacheEntry | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = CachedSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) return null;
    const latest = tidyRelease(parsed.data.data.latest);
    if (!latest) return null;
    const releases = parsed.data.data.releases
      .map(tidyRelease)
      .filter((r): r is Release => r !== null);
    return {
      at: parsed.data.at,
      etag: parsed.data.etag ?? undefined,
      backoffUntil: parsed.data.backoffUntil,
      data: { latest, releases: releases.length ? releases : [latest] },
    };
  } catch {
    return null; // private mode, disabled storage - not a problem
  }
}

function writeCache(entry: CacheEntry): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    /* the page works just as well without it */
  }
}

/* When this tab last actually asked GitHub, so focus and visibility
   events cannot turn into a request storm. */
let lastFetchAt = 0;

type FetchOutcome =
  | { kind: 'ok'; body: unknown; etag?: string }
  | { kind: 'not-modified' }
  | { kind: 'rate-limited'; until: number }
  | { kind: 'failed' };

async function fetchReleases(etag?: string): Promise<FetchOutcome> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (etag) headers['If-None-Match'] = etag;
  let response: Response;
  try {
    /* 'no-cache' revalidates instead of trusting a stored copy, but
       still lets the browser and GitHub answer 304 - unlike the old
       'no-store', which forced a full, rate-limit-counted download
       every single time. */
    response = await fetch(`${API}/releases?per_page=30`, { headers, cache: 'no-cache' });
  } catch {
    return { kind: 'failed' };
  }
  if (response.status === 304) return { kind: 'not-modified' };
  if (response.status === 403 || response.status === 429) {
    const retryAfter = Number(response.headers.get('retry-after'));
    const reset = Number(response.headers.get('x-ratelimit-reset'));
    const until =
      retryAfter > 0
        ? Date.now() + retryAfter * 1000
        : reset > 0
          ? reset * 1000
          : Date.now() + DEFAULT_BACKOFF_MS;
    return { kind: 'rate-limited', until };
  }
  if (!response.ok) return { kind: 'failed' };
  try {
    return {
      kind: 'ok',
      body: (await response.json()) as unknown,
      etag: response.headers.get('etag') ?? undefined,
    };
  } catch {
    return { kind: 'failed' };
  }
}

export async function loadReleases(force = false): Promise<ReleaseData | null> {
  const cached = readCache();
  const now = Date.now();
  if (cached && now < cached.backoffUntil) return cached.data; // GitHub said wait
  if (!force && cached && now - cached.at < CACHE_MS) return cached.data;
  if (now - lastFetchAt < MIN_FETCH_GAP_MS) return cached?.data ?? null;
  lastFetchAt = now;

  /* One request, not two: the list's first non-prerelease entry is
     what /releases/latest would have said. */
  const outcome = await fetchReleases(cached?.etag);
  if (outcome.kind === 'not-modified' && cached) {
    writeCache({ ...cached, at: now }); // still true, freshly confirmed
    return cached.data;
  }
  if (outcome.kind === 'rate-limited') {
    if (cached) writeCache({ ...cached, backoffUntil: outcome.until });
    return cached?.data ?? null; // stale beats hammering a spent limit
  }
  if (outcome.kind !== 'ok' || !Array.isArray(outcome.body)) {
    return cached?.data ?? null; // yesterday's answer beats no answer
  }

  const releases = outcome.body
    .map(tidyRelease)
    .filter((r): r is Release => r !== null);
  const latest = releases.find((r) => !r.prerelease) ?? releases[0] ?? null;
  if (!latest) return cached?.data ?? null;

  const data = { latest, releases };
  writeCache({ at: now, etag: outcome.etag, backoffUntil: 0, data });
  return data;
}

/* ------------------------------------------------------------------ */
/*  The static fallback                                                */
/*                                                                     */
/*  Real releases with real links and dates, checked against the API  */
/*  in December 2026. This is what a visitor sees for the first       */
/*  moment, and for the whole visit if GitHub can't be reached - so   */
/*  the site never goes blank and never guesses. Refresh it once in   */
/*  a while if the latest version moves a long way past v0.3.0.       */
/* ------------------------------------------------------------------ */

export const FALLBACK: ReleaseData = (() => {
  const releases: Release[] = [
    {
      tag_name: 'v0.3.4',
      name: 'Velora v0.3.4 - Terminal in the Editor and TermTint Colours',
      html_url: `${REPO_URL}/releases/tag/v0.3.4`,
      published_at: '2026-12-23T14:03:00Z',
      prerelease: false,
      body: 'The terminal can live full height in the editor sheet now, sessions and scrollback intact, and TermTint colours are on by default - the complete styling core ported to Rust with credit to Hasher Amin under its MIT licence. Reopening Velora no longer signs you out of GitHub on a passing network failure, closing the last terminal closes the bottom panel, and the launch is lighter. The full notes live on GitHub.',
      assets: [],
    },
    {
      tag_name: 'v0.3.3',
      name: 'Velora v0.3.3 - Extensions, Fonts and Themes, Session Restore',
      html_url: `${REPO_URL}/releases/tag/v0.3.3`,
      published_at: '2026-12-22T23:25:00Z',
      prerelease: false,
      body: 'Declarative extensions arrived, with official Fonts and Themes extensions, detail pages in the editor sheet, and install, disable and uninstall in the sidebar. Velora also reopens your last project and session on launch. The full notes live on GitHub.',
      assets: [],
    },
    {
      tag_name: 'v0.3.0',
      name: 'Velora v0.3.0 - Your Work Survives',
      html_url: `${REPO_URL}/releases/tag/v0.3.0`,
      published_at: '2026-12-21T19:39:56Z',
      prerelease: false,
      body: "Velora's third release, and the one where it learned to protect your work. Crash recovery that doesn't ask permission, guarded autosave, atomic saves, and a real choice when a file changes underneath you. Previews grew up in the same round - Markdown syncs by line, HTML reloads in place - and the full notes live on GitHub.",
      assets: [],
    },
    {
      tag_name: 'v0.2.0',
      name: 'Velora v0.2.0 - Now It Runs Your Code',
      html_url: `${REPO_URL}/releases/tag/v0.2.0`,
      published_at: '2026-12-21T17:38:17Z',
      prerelease: false,
      body: "Velora's second release. The first proved the design; this one makes the studio do real work - a real ConPTY terminal, F5 run-current-file, Git that acts, Markdown and HTML previews, an in-app browser, and the measured speed work. The full notes live on GitHub.",
      assets: [],
    },
    {
      tag_name: 'v0.0.1',
      name: 'Velora v0.0.1 - A Quiet Studio for Code',
      html_url: `${REPO_URL}/releases/tag/v0.0.1`,
      published_at: '2026-12-21T10:50:19Z',
      prerelease: false,
      body: "Velora's first release: a personal, premium desktop IDE by ARQYON Tech, designed from scratch rather than borrowed from another editor. The canvas, the Rust core, Monaco editing, command palette and quick open, project search, and honest labels for everything that wasn't built yet. The full notes live on GitHub.",
      assets: [],
    },
  ];
  return { latest: releases[0] as Release, releases };
})();

/* ------------------------------------------------------------------ */
/*  Choosing the installer                                             */
/*                                                                     */
/*  Tauri's Windows build produces an NSIS setup .exe and an .msi,    */
/*  and the updater later adds .sig and .json files beside them.      */
/*  Adil wants the .msi to lead, the way VS Code offers its installer;     */
/*  is offered second. Signatures and metadata are never downloads.    */
/* ------------------------------------------------------------------ */

export interface PickedInstallers {
  primary: ReleaseAsset | null;
  secondary: ReleaseAsset | null;
  installers: ReleaseAsset[];
}

export function pickInstallers(assets: ReleaseAsset[]): PickedInstallers {
  const list = assets.filter(
    (asset) =>
      /^https:\/\//.test(asset.browser_download_url) &&
      !/\.(sig|json|txt|yml|yaml|blockmap)$/i.test(asset.name),
  );
  const exes = list.filter((a) => /\.exe$/i.test(a.name));
  const msis = list.filter((a) => /\.msi$/i.test(a.name));

  /* NSIS first ("Velora_0.3.0_x64-setup.exe"), then any other .exe.
     Within a group, x64 leads when both architectures are present. */
  const rank = (asset: ReleaseAsset): number => {
    let score = 0;
    if (/setup\.exe$/i.test(asset.name)) score -= 10;
    if (/x64|amd64/i.test(asset.name)) score -= 2;
    if (/arm64|aarch64/i.test(asset.name)) score += 2;
    return score;
  };
  exes.sort((a, b) => rank(a) - rank(b));
  msis.sort((a, b) => rank(a) - rank(b));

  const primary = msis[0] ?? exes[0] ?? null;
  const secondary = primary && /\.msi$/i.test(primary.name) ? (exes[0] ?? null) : null;
  return { primary, secondary, installers: [...msis, ...exes] };
}

export function installerLabel(asset: ReleaseAsset): string {
  if (/\.msi$/i.test(asset.name)) return 'MSI installer';
  if (/setup\.exe$/i.test(asset.name)) return 'Windows setup (.exe)';
  return 'Windows installer (.exe)';
}

export function formatSize(bytes: number): string {
  if (!bytes || bytes < 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  const units = ['kB', 'MB', 'GB'];
  let value = bytes;
  let unit = -1;
  do {
    value /= 1024;
    unit++;
  } while (value >= 1024 && unit < units.length - 1);
  return `${value >= 100 ? Math.round(value) : value.toFixed(1).replace(/\.0$/, '')} ${units[unit]}`;
}

export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

/* "Velora v0.3.0 - Your Work Survives" reads better as its title alone,
   since the tag is already sitting right above it. */
export function releaseTitle(release: Release): string {
  const stripped = release.name
    .replace(/^Velora\s+/i, '')
    .replace(
      new RegExp(`^${release.tag_name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*[--–:]\\s*`),
      '',
    )
    .trim();
  return stripped || release.name || release.tag_name || 'Release';
}
