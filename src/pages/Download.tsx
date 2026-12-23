import { Link } from 'react-router-dom';
import { CodeBlock, DownloadButtons, PageHead, PageTitle, Reveal, SOURCE_COMMANDS } from '../components/ui';
import { REPO_URL, formatDate, formatSize, installerLabel, pickInstallers, releaseTitle } from '../lib/github';
import { useReleases } from '../lib/releases';

const PLATFORMS = [
  {
    name: 'Windows',
    state: 'Available now',
    now: true,
    body: "Where Velora lives and where it's tested - Windows 11, PowerShell, WebView2 already on the machine.",
  },
  {
    name: 'Linux',
    state: 'Next',
    now: false,
    body: 'The core already runs there; the first real binary did. A packaged release comes after Windows settles.',
  },
  {
    name: 'macOS',
    state: 'When it can carry the cost',
    now: false,
    body: "Signing a Mac app means an Apple Developer membership, every year. macOS arrives when the project earns enough to carry it - that's the whole reason, and it's enough of one.",
  },
];

const PREREQS: [string, React.ReactNode][] = [
  ['Node.js 22 or newer', <a className="text-link" href="https://nodejs.org">nodejs.org</a>],
  ['Rust, MSVC toolchain', <>from <a className="text-link" href="https://rustup.rs">rustup.rs</a> - accept the default</>],
  ['Microsoft C++ Build Tools', 'the “Desktop development with C++” workload'],
  ['WebView2', 'already present on Windows 11'],
  ['Git on your PATH', 'if you want the Git card to have anything to say'],
];

export function Download() {
  const { latest } = useReleases();
  const picked = pickInstallers(latest.assets);
  const { primary, secondary, installers } = picked;
  const date = formatDate(latest.published_at);
  const withDigest = installers.filter((a) => a.digest);

  return (
    <div className="mx-auto max-w-page px-6 max-[680px]:px-5 pt-[clamp(64px,9vw,110px)] pb-[clamp(90px,11vw,150px)]">
      <PageTitle title="Download Velora - Windows first" />
      <PageHead
        eyebrow="Download"
        lede={<>Velora is built by one person, so platforms arrive in an order rather than all at once. This page reads GitHub Releases directly, which means the version below is always the current one - nobody has to remember to update a website.</>}
      >
        Windows first.<br /><em>Honestly sequenced.</em>
      </PageHead>

      <Reveal className="glass-card relative mt-[clamp(44px,6vw,68px)] overflow-hidden p-[clamp(36px,5vw,60px)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(560px_320px_at_8%_-10%,rgba(124,108,240,0.28),transparent_70%),radial-gradient(500px_300px_at_100%_115%,rgba(45,160,170,0.18),transparent_70%)]" />
        <div className="relative max-w-[720px]" aria-live="polite">
          <p className="text-xs font-[650] tracking-[0.18em] text-ink-3 uppercase">
            Latest release · <strong className="text-jade">{latest.tag_name}</strong>
            {date ? ` · ${date}` : ''}
          </p>
          {primary ? (
            <>
              <h2 className="display mt-4 mb-4 text-[clamp(30px,4vw,42px)] leading-[1.12]">Velora {latest.tag_name}, for Windows</h2>
              <p className="text-ink-2">
                <em>{releaseTitle(latest)}.</em> This button points at the installer attached to the
                latest GitHub release, so it can never be a version behind. Run it, and Velora lives
                in your Start Menu like anything else you use every day.
              </p>
            </>
          ) : (
            <>
              <h2 className="display mt-4 mb-4 text-[clamp(30px,4vw,42px)] leading-[1.12]">The Windows installer is coming to this page</h2>
              <p className="text-ink-2">
                {latest.tag_name} - <em>{releaseTitle(latest)}</em> - is published and real, but its
                installer hasn't been attached to the release yet, so this page won't pretend a
                download button exists. It reads GitHub Releases directly: the moment the installer
                lands there, the button appears right here, with its size, and nobody has to edit the
                site. Until then the source build below gives you exactly the same app.
              </p>
            </>
          )}
          <div className="mt-[30px]">
            <DownloadButtons large align="start" sourceHref="/download#source" />
          </div>
          {primary ? (
            <p className="mt-4 text-sm text-ink-3">
              {[installerLabel(primary), formatSize(primary.size)].filter(Boolean).join(' · ')}
              {secondary ? ' · an MSI is there too, if your machine prefers one' : ''}
              {' · '}<Link className="text-link" to="/releases">release notes</Link>
              {' · '}<a className="text-link" href={`${REPO_URL}/releases`}>older versions</a>
            </p>
          ) : (
            <p className="mt-4 text-sm text-ink-3">
              Prefer to watch for it?{' '}
              <a className="text-link" href={`${REPO_URL}/releases`}>GitHub can tell you when a release lands</a>,
              or read the <Link className="text-link" to="/releases">release notes</Link> while you wait.
            </p>
          )}
        </div>

        {installers.length > 0 ? (
          <div className="relative mt-10 max-w-[720px]">
            <h3 className="text-[11.5px] font-[650] tracking-[0.2em] text-ink-3 uppercase">Everything attached to {latest.tag_name}</h3>
            <ul className="mt-3">
              {installers.map((asset) => (
                <li key={asset.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-3.5 last:border-0">
                  <a className="font-mono text-[13.5px] text-ink hover:text-accent" href={asset.browser_download_url}>{asset.name}</a>
                  <span className="text-[13.5px] text-ink-3">
                    {installerLabel(asset)}{formatSize(asset.size) ? ` · ${formatSize(asset.size)}` : ''}
                  </span>
                </li>
              ))}
            </ul>
            {withDigest.length > 0 ? (
              <div className="mt-5 rounded-2xl border border-line bg-[rgba(12,14,24,0.5)] p-5">
                <h4 className="text-sm font-[620]">Checksums, from GitHub</h4>
                <p className="mt-1.5 text-[13.5px] text-ink-3">
                  GitHub computed these for the uploaded files. In PowerShell,{' '}
                  <code>Get-FileHash .\the-file.exe</code> should agree.
                </p>
                <ul className="mt-3 grid gap-2.5">
                  {withDigest.map((asset) => (
                    <li key={asset.name} className="text-[12.5px] break-all">
                      <span className="text-ink-3">{asset.name}</span>
                      <br /><code className="font-mono text-[#cbc0ff]">{asset.digest}</code>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : null}

        <ul className="relative mt-[52px] grid grid-cols-3 gap-9 border-t border-line pt-10 max-[980px]:grid-cols-1 max-[980px]:gap-7">
          {PLATFORMS.map((platform) => (
            <li key={platform.name}>
              <div className="mb-2.5 flex flex-wrap items-baseline gap-3">
                <h3 className="font-display text-[23px] font-[540]">{platform.name}</h3>
                <span className={`rounded-full px-2.5 py-[3px] text-[10.5px] font-[650] tracking-[0.13em] whitespace-nowrap uppercase ${platform.now ? 'bg-jade text-[#0c2a23]' : 'border border-line-strong text-ink-3'}`}>
                  {platform.state}
                </span>
              </div>
              <p className="text-[14.5px] text-ink-2">{platform.body}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <div id="source" className="mt-[18px] grid grid-cols-[1.15fr_1fr] gap-[18px] max-[980px]:grid-cols-1">
        <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6">
          <h2 className="mb-2.5 font-display text-2xl font-[540]">Build it from source</h2>
          <p className="text-[15.5px] text-ink-2">In PowerShell, from wherever you keep your projects:</p>
          <CodeBlock code={SOURCE_COMMANDS} />
          <p className="text-[15.5px] text-ink-2">
            <code>tauri build</code> gives you a standalone app and an installer of your own. Prefer
            to run it live and pull changes as they land? <code>npm run tauri dev</code> does that instead.
          </p>
          <p className="mt-[18px] text-sm text-ink-3">
            The first run compiles the Rust core and Tauri itself, so give it a few minutes and let it
            finish - it isn't stuck. One honest caveat: a copy you install yourself won't auto-update
            after later pushes. Pulling and rebuilding is the update, for now.
          </p>
        </Reveal>

        <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6">
          <h2 className="mb-2.5 font-display text-2xl font-[540]">What you'll need</h2>
          <ul>
            {PREREQS.map(([name, note]) => (
              <li key={name} className="flex items-baseline justify-between gap-5 border-b border-line py-[13px] text-[15px] last:border-0 max-[680px]:flex-col max-[680px]:gap-0.5">
                <strong className="font-semibold">{name}</strong>
                <span className="text-right text-[13.5px] text-ink-3 max-[680px]:text-left">{note}</span>
              </li>
            ))}
          </ul>
          <p className="mt-[18px] text-sm text-ink-3">
            Something looks off? <a className="text-link" href="https://tauri.app/start/prerequisites/">Tauri's prerequisite page</a> is the reference.
            Just want to see the interface? <code>npm run dev</code> serves it in a browser - the design
            is all there, and Velora tells you plainly that real folders need the Rust core.
          </p>
        </Reveal>
      </div>

      <div className="mt-[18px] grid grid-cols-2 gap-[18px] max-[980px]:grid-cols-1">
        <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6">
          <h2 className="mb-3 font-display text-2xl font-[540]">Setup .exe or MSI?</h2>
          <p className="text-[15.5px] text-ink-2">
            Tauri's Windows build makes both from the same app, so this is a question about your
            machine, not about Velora. The <strong className="text-ink">NSIS setup .exe</strong> is
            what most people want: double-click, follow a short wizard, done - which is why this page
            leads with it whenever both exist.
          </p>
          <p className="mt-4 text-[15.5px] text-ink-2">
            The <strong className="text-ink">MSI</strong> is Windows' own installer format. Pick it
            if your machine is managed, if a policy prefers MSI packages, or if you'd rather install
            silently with <code>msiexec</code>. Either way you get the same Velora, and WebView2 is
            already on Windows 11, so there's nothing else to fetch.
          </p>
        </Reveal>
        <Reveal as="article" className="glass-card px-[38px] pt-9 pb-10 max-[680px]:px-6">
          <h2 className="mb-3 font-display text-2xl font-[540]">What Velora asks of your machine</h2>
          <ul className="grid gap-3 text-[15.5px] text-ink-2">
            <li><strong className="text-ink">Windows 11</strong> is where it's developed and tested, with PowerShell as the default shell.</li>
            <li><strong className="text-ink">No account, no telemetry.</strong> The editor engine, language workers and all three typefaces ship inside the app, so it works fully offline.</li>
            <li><strong className="text-ink">Git on your PATH</strong>, only if you want the Git card - Velora runs your system Git rather than bundling its own.</li>
            <li><strong className="text-ink">Your toolchains stay yours.</strong> F5 checks that Node, Python, Rust or the rest are really installed before it runs anything, and says so when they aren't.</li>
          </ul>
          <p className="mt-5 text-sm text-ink-3">
            No minimum-spec table here, because none has been measured. The{' '}
            <Link className="text-link" to="/performance">performance numbers</Link> live on their own page.
          </p>
        </Reveal>
      </div>
    </div>
  );
}
