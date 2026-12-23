import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { FALLBACK, loadReleases, type ReleaseData } from './github';

/* One fetch for the whole site. The provider starts from the honest
   static fallback - so the first paint already tells the truth - then
   swaps in GitHub's answer (or the cache's) when it arrives. It also
   re-checks every two minutes and whenever the tab becomes visible
   again, so a release published while the page is open appears without
   a manual reload. A failed request simply leaves the current answer
   standing. */

interface ReleasesState extends ReleaseData {
  /** True once a live or cached GitHub answer has replaced the fallback. */
  live: boolean;
}

const ReleasesContext = createContext<ReleasesState>({ ...FALLBACK, live: false });

export function ReleasesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ReleasesState>({ ...FALLBACK, live: false });

  useEffect(() => {
    let cancelled = false;
    const refresh = (force: boolean) => {
      loadReleases(force)
        .then((data) => {
          if (!cancelled && data) setState({ ...data, live: true });
        })
        .catch(() => {
          /* the current answer already tells the truth */
        });
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') refresh(true);
    };

    refresh(false);
    const timer = window.setInterval(() => refresh(true), 2 * 60 * 1000);
    document.addEventListener('visibilitychange', onVisible);
    window.addEventListener('focus', onVisible);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      window.removeEventListener('focus', onVisible);
    };
  }, []);

  return <ReleasesContext.Provider value={state}>{children}</ReleasesContext.Provider>;
}

export function useReleases(): ReleasesState {
  return useContext(ReleasesContext);
}
