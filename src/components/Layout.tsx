import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { REPO_URL, pickInstallers } from '../lib/github';
import { useReleases } from '../lib/releases';

/* Lenis, kept gentle. The point is the app's calm - a page that glides
   a little and settles - not a page that performs. Three rules:
   reduced motion means no smooth scroll at all, a route change lands
   at the top, and a hash lands on its target with room for the nav. */

function useSmoothScroll() {
  const location = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const firstRender = useRef(true);
  const lastPath = useRef(location.pathname);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
      smoothWheel: true,
      // Touch already feels right on its own; don't fight the finger.
      syncTouch: false,
    });
    lenisRef.current = lenis;
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const { hash } = location;
    const wasFirst = firstRender.current;
    const changedPage = lastPath.current !== location.pathname;
    firstRender.current = false;
    lastPath.current = location.pathname;

    const scrollToTarget = () => {
      const el = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
      const lenis = lenisRef.current;
      if (el) {
        // Arriving on a new page at an anchor should feel like arriving,
        // not like travelling the whole page. Same-page anchors glide.
        // html scroll-padding-top already leaves room for the floating nav;
        // Lenis and scrollIntoView both honour it, so no extra offset.
        if (lenis) {
          lenis.scrollTo(el, { offset: -30, immediate: wasFirst || changedPage, duration: 1.1 });
        } else {
          el.scrollIntoView({ behavior: wasFirst || changedPage ? 'auto' : 'smooth' });
        }
      } else if (!wasFirst) {
        if (lenis) lenis.scrollTo(0, { immediate: true });
        else window.scrollTo(0, 0);
      }
    };
    // Let the new page paint first, or the anchor won't exist yet.
    const raf = requestAnimationFrame(() => requestAnimationFrame(scrollToTarget));
    // Fonts arriving a beat later can move an anchor on a fresh page;
    // settle onto it once more, but only for arrivals, never mid-read.
    if (hash && (wasFirst || changedPage)) {
      document.fonts?.ready.then(() => scrollToTarget()).catch(() => {});
    }
    return () => cancelAnimationFrame(raf);
  }, [location]);
}

const NAV = [
  { to: '/design', label: 'Design' },
  { to: '/features', label: 'Features' },
  { to: '/performance', label: 'Performance' },
  { to: '/download', label: 'Download' },
  { to: '/guide', label: 'Guide' },
  { to: '/releases', label: 'Releases' },
  { to: '/changelog', label: 'Changelog' },
  { to: '/about', label: 'Open source' },
];

function Brand({ size = 30 }: { size?: number }) {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center gap-[11px] font-display text-[21px] font-[560] tracking-[0.01em] text-ink max-[420px]:gap-2 max-[420px]:text-[19px]" aria-label="Velora - home">
      <img src="/assets/velora-logo.svg" alt="" width={size} height={size} className="block rounded-lg max-[420px]:h-[26px] max-[420px]:w-[26px]" />
      <span>Velora</span>
    </Link>
  );
}

export function Layout() {
  useSmoothScroll();
  const { latest } = useReleases();
  const { primary } = pickInstallers(latest.assets);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <>
      <a
        href="#main"
        className="fixed top-3.5 left-3.5 z-[60] -translate-y-20 rounded-full border border-line-strong bg-[rgba(34,38,62,0.9)] px-[18px] py-2.5 text-ink transition-transform focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div className="canvas" aria-hidden="true"><div className="aurora-c" /><div className="grain" /></div>

      <header className="sticky top-3.5 z-50 mx-auto mt-3.5 max-w-[calc(1180px+48px)] px-6 max-[680px]:px-3.5">
        <nav
          aria-label="Primary"
          className="flex items-center gap-4 rounded-full border border-line-strong bg-[rgba(26,29,48,0.82)] py-2.5 pr-3 pl-5 shadow-float backdrop-blur-[12px] backdrop-saturate-[1.2] max-[1080px]:flex-wrap max-[1080px]:gap-2.5 max-[1080px]:rounded-[28px] max-[1080px]:pl-[18px] max-[420px]:gap-2 max-[420px]:pr-2 max-[420px]:pl-3.5"
        >
          <Brand />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="nav-links"
            onClick={() => setOpen((v) => !v)}
            className="order-2 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-line bg-glass-soft text-ink max-[1080px]:inline-flex"
          >
            <span className="sr-only">Menu</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 8h16M4 16h16" /></svg>
          </button>
          <ul
            id="nav-links"
            className={`mx-auto flex gap-1 max-[1080px]:order-3 max-[1080px]:mt-1.5 max-[1080px]:w-full max-[1080px]:flex-col max-[1080px]:gap-0.5 max-[1080px]:border-t max-[1080px]:border-line max-[1080px]:px-1 max-[1080px]:pt-2 max-[1080px]:pb-2.5 ${open ? '' : 'max-[1080px]:hidden'}`}
          >
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `block rounded-full px-3 py-2 text-[14px] font-medium transition-colors max-[1080px]:px-4 max-[1080px]:py-3 max-[1080px]:text-base ${
                      isActive ? 'bg-glass-hover text-ink' : 'text-ink-2 hover:bg-glass-hover hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="ml-auto flex items-center gap-3.5 max-[1080px]:gap-2.5">
            <a href={REPO_URL} aria-label="Velora on GitHub" className="inline-flex items-center gap-2 text-[14.5px] font-medium text-ink-2 hover:text-ink max-[680px]:hidden">
              <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.06-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" /></svg>
              <span className="max-[1080px]:hidden">GitHub</span>
            </a>
            {primary ? (
              <a className="btn btn-primary px-5 py-2.5 text-[14.5px] whitespace-nowrap max-[680px]:px-[15px] max-[680px]:py-[9px] max-[680px]:text-[13.5px] max-[420px]:px-3 max-[420px]:text-[13px]" href={primary.browser_download_url}>
                Download {latest.tag_name}
              </a>
            ) : (
              <Link className="btn btn-primary px-5 py-2.5 text-[14.5px] whitespace-nowrap max-[680px]:px-[15px] max-[680px]:py-[9px] max-[680px]:text-[13.5px] max-[420px]:px-3 max-[420px]:text-[13px]" to="/download">
                Get Velora
              </Link>
            )}
          </div>
        </nav>
      </header>

      <main id="main" key={location.pathname} className="page-enter">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-[rgba(12,14,24,0.72)] backdrop-blur-[8px]">
        <div className="mx-auto grid max-w-page grid-cols-[1.4fr_1fr] gap-x-20 gap-y-[50px] px-6 pt-[70px] pb-[50px] max-[680px]:grid-cols-1 max-[680px]:gap-y-10 max-[680px]:px-5 max-[680px]:pt-14">
          <div>
            <Brand size={28} />
            <p className="mt-5 max-w-[420px] text-[15px] text-ink-2">
              A quiet studio for code. Built by <strong>ARQYON Tech</strong> - engineering
              intelligent, secure and scalable digital solutions.
            </p>
            <p className="mt-5 text-sm text-ink-3">
              Created and maintained by{' '}
              <a className="text-link" href="https://github.com/adil12hassan">Syed Adil Hassan</a>.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 max-[680px]:gap-6">
            <div>
              <h3 className="mb-[18px] text-[11.5px] font-[650] tracking-[0.2em] text-ink-3 uppercase">Velora</h3>
              <ul className="grid gap-[11px] text-[15px] text-ink-2 [&_a:hover]:text-ink">
                <li><Link to="/design">Design</Link></li>
                <li><Link to="/features">Features</Link></li>
                <li><Link to="/performance">Performance</Link></li>
                <li><Link to="/guide">Guide</Link></li>
                <li><Link to="/download">Download</Link></li>
                <li><Link to="/releases">Releases</Link></li>
                <li><Link to="/changelog">Changelog</Link></li>
                <li><Link to="/about">Open source</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="mb-[18px] text-[11.5px] font-[650] tracking-[0.2em] text-ink-3 uppercase">Project</h3>
              <ul className="grid gap-[11px] text-[15px] text-ink-2 [&_a:hover]:text-ink">
                <li><a href={REPO_URL}>GitHub repository</a></li>
                <li><a href={`${REPO_URL}/releases`}>Releases on GitHub</a></li>
                <li><a href={`${REPO_URL}/issues`}>Issues</a></li>
                <li><a href={`${REPO_URL}/blob/main/LICENSE`}>Licence</a></li>
              </ul>
            </div>
          </nav>
        </div>
        <p className="mx-auto flex max-w-page flex-wrap justify-between gap-x-10 gap-y-4 border-t border-line px-6 pt-[26px] pb-9 text-[13px] text-ink-3">
          <span>© 2026 ARQYON Tech · Apache 2.0 from v0.3.6 (v0.3.5 MIT)</span>
          <span>No tracking on this site. It asks GitHub for the latest release, and that's the only request it makes for you.</span>
        </p>
      </footer>
    </>
  );
}
