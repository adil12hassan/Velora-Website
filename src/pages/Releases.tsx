import { PageHead, PageTitle, Reveal } from '../components/ui';
import { REPO_URL, formatDate, formatSize, installerLabel, pickInstallers, releaseTitle, type Release } from '../lib/github';
import { markdownToHtml } from '../lib/markdown';
import { useReleases } from '../lib/releases';

function ReleaseCard({ release, isLatest }: { release: Release; isLatest: boolean }) {
  const { installers } = pickInstallers(release.assets);
  const date = formatDate(release.published_at);
  return (
    <Reveal as="article" className="glass-card grid grid-cols-[280px_1fr] gap-x-14 gap-y-6 p-[clamp(30px,4vw,46px)] max-[980px]:grid-cols-1 max-[980px]:gap-2">
      <header>
        <p className="flex flex-wrap items-center gap-3 font-mono text-sm font-medium text-accent">
          {release.tag_name}
          {isLatest ? <span className="rounded-full bg-jade px-[11px] py-[3px] font-sans text-[10.5px] font-[650] tracking-[0.13em] text-[#0c2a23] uppercase">Latest</span> : null}
          {release.prerelease ? <span className="rounded-full border border-[rgba(238,194,127,0.5)] px-[11px] py-[3px] font-sans text-[10.5px] font-[650] tracking-[0.13em] text-amber uppercase">Preview</span> : null}
        </p>
        <h2 className="mt-3.5 mb-2.5 font-display text-[30px] leading-[1.15] font-medium tracking-[-0.01em]">{releaseTitle(release)}</h2>
        {date ? (
          <p className="text-sm text-ink-3"><time dateTime={release.published_at}>{date}</time></p>
        ) : null}
        {installers.length > 0 ? (
          <p className="mt-5 flex flex-wrap gap-2">
            {installers.map((asset) => (
              <a
                key={asset.name}
                href={asset.browser_download_url}
                className="rounded-full border border-line-strong bg-glass-soft px-[13px] py-1.5 font-mono text-xs text-ink-2 hover:bg-glass-hover hover:text-ink"
              >
                {installerLabel(asset)}{formatSize(asset.size) ? ` · ${formatSize(asset.size)}` : ''}
              </a>
            ))}
          </p>
        ) : (
          <p className="mt-5 text-[13px] text-ink-3">No installer attached to this one.</p>
        )}
      </header>
      <div className="min-w-0">
        {release.body.trim() ? (
          /* Safe by construction: markdownToHtml escapes everything
             first, so raw HTML in the notes arrives as text. */
          <div className="prose-velora" dangerouslySetInnerHTML={{ __html: markdownToHtml(release.body) }} />
        ) : (
          <p className="text-[15.5px] text-ink-2">No notes were written for this one. The commits tell the story.</p>
        )}
        <p className="mt-6 text-[14.5px] font-[550]">
          <a className="text-accent hover:text-[#c4b5fd]" href={release.html_url}>This release on GitHub →</a>
        </p>
      </div>
    </Reveal>
  );
}

export function Releases() {
  const { latest, releases, live } = useReleases();
  return (
    <div className="mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Velora releases - notes, straight from GitHub" />
      <PageHead
        eyebrow="Releases"
        lede={<>This list isn't maintained by hand. It's read from the repository's releases when you open the site, so a new version shows up here - notes, date, installers and all - the moment it's published. {live ? null : 'GitHub hasn’t answered yet, so what follows is the last known list, kept honest rather than blank.'}</>}
      >
        Straight from GitHub,<br /><em>notes and all.</em>
      </PageHead>

      <div className="mt-[clamp(44px,6vw,68px)] grid gap-[18px]" aria-live="polite">
        {releases.map((release) => (
          <ReleaseCard key={release.tag_name} release={release} isLatest={release.tag_name === latest.tag_name} />
        ))}
      </div>
      <p className="mt-[30px] text-center font-[550]">
        <a className="text-accent hover:text-[#c4b5fd]" href={`${REPO_URL}/releases`}>Every release, on GitHub →</a>
      </p>
    </div>
  );
}
