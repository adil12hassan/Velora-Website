import { Link } from 'react-router-dom';
import { DownloadButtons, DownloadNote, PageTitle, Reveal, SectionHead } from '../components/ui';
import { REPO_URL, pickInstallers } from '../lib/github';
import { useReleases } from '../lib/releases';

/* Home is the front door, not the whole house. Design, features and
   performance each live at their own address; this page shows Velora,
   gives a taste of each room, and gets out of the way of the download. */

const ROOMS = [
  { to: '/design', eyebrow: 'The design', title: 'Nothing was borrowed', body: "No activity bar, no tab strip, no status bar. A command island, document pills, glass cards and a dock, floating on aurora light.", cta: 'See the studio canvas' },
  { to: '/features', eyebrow: 'What works today', title: 'Serious underneath', body: 'A real terminal, F5 to run the file in front of you, Git that acts, previews, and crash recovery that keeps your work safe.', cta: 'Read the features' },
  { to: '/performance', eyebrow: 'Performance', title: '31 ms for 12,001 files', body: "Three measured numbers and no adjectives. The heavy panels load lazily, so startup doesn't pay for what you never open.", cta: 'Check the measurements' },
  { to: '/guide', eyebrow: 'Guide', title: 'Learn the studio', body: 'Shortcuts, editing, terminal, Git, previews, autosave and the rules the Rust core enforces — the practical manual.', cta: 'Open the guide' },
  { to: '/releases', eyebrow: 'Releases', title: 'Every version, honestly', body: 'Full notes for every release, straight from GitHub, including the bugs real use found and what fixed them.', cta: 'Browse releases' },
  { to: '/about', eyebrow: 'Open source', title: 'MIT, meant sincerely', body: 'ARQYON Tech, one maintainer, AI assistance credited plainly, and a clear way to contribute or report a problem.', cta: 'About the project' },
];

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
          <picture className="relative block rounded-[34px] border border-line-strong bg-[rgba(34,38,62,0.55)] p-2.5 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-[8px] max-[680px]:rounded-3xl max-[680px]:p-1.5">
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


      <section className="mx-auto max-w-page px-6 pt-[clamp(80px,11vw,150px)]" aria-labelledby="explore-title">
        <SectionHead
          eyebrow="Explore Velora"
          lede={<>Each part of the studio has its own page now. Start wherever your curiosity is — the download will still be here when you come back.</>}
        >
          <span id="explore-title">One studio,<br /><em>several rooms.</em></span>
        </SectionHead>
        <div className="grid grid-cols-3 gap-[18px] max-[980px]:grid-cols-1">
          {ROOMS.map((room) => (
            <Reveal as="article" key={room.to} className="glass-card px-8 pt-[30px] pb-[34px]">
              <p className="text-[11px] font-[650] tracking-[0.18em] text-amber uppercase">{room.eyebrow}</p>
              <h3 className="mt-3.5 mb-2.5 font-display text-2xl font-[540] tracking-[-0.01em]">{room.title}</h3>
              <p className="text-[15.5px] text-ink-2">{room.body}</p>
              <Link className="text-link mt-5 inline-block font-medium" to={room.to}>{room.cta} →</Link>
            </Reveal>
          ))}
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
