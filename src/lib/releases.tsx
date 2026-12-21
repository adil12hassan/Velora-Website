import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { FALLBACK, loadReleases, type ReleaseData } from './github';

/* One fetch for the whole site. The provider starts from the honest
   static fallback — so the first paint already tells the truth — then
   swaps in GitHub's answer (or the cache's) when it arrives. Pages
   never refetch on navigation, and a failed request simply leaves the
   fallback standing. */

interface ReleasesState extends ReleaseData {
  /** True once a live or cached GitHub answer has replaced the fallback. */
  live: boolean;
}

const ReleasesContext = createContext<ReleasesState>({ ...FALLBACK, live: false });

export function ReleasesProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ReleasesState>({ ...FALLBACK, live: false });

  useEffect(() => {
    let cancelled = false;
    loadReleases()
      .then((data) => {
        if (!cancelled && data) setState({ ...data, live: true });
      })
      .catch(() => {
        /* the fallback already tells the truth */
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return <ReleasesContext.Provider value={state}>{children}</ReleasesContext.Provider>;
}

export function useReleases(): ReleasesState {
  return useContext(ReleasesContext);
}
