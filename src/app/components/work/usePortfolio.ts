import { useMemo } from "react";
import { useCMS } from "../../contexts/CMSContext";
import { getMergedProjects } from "../../data/projects";
import { buildPortfolio } from "../../data/portfolio";

/** The portfolio's projects, in display order. Shows the built-in list until the CMS answers. */
export function usePortfolio() {
  const { store, loading } = useCMS();
  return useMemo(
    () => buildPortfolio(!loading && store["cmsNewProjects"] ? getMergedProjects(store) : null),
    [store, loading],
  );
}
