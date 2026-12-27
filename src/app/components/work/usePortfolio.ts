import { useMemo } from "react";
import { useCMS } from "../../contexts/CMSContext";
import { getMergedProjects } from "../../data/projects";
import { buildPortfolio, isListed } from "../../data/portfolio";

/** The projects on the homepage and the Work page, in display order. */
export function usePortfolio() {
  const projects = useCaseStudies();
  return useMemo(() => projects.filter((p) => isListed(p.id)), [projects]);
}

/**
 * Every project with a case study, for pages that refer to one by name. Shows
 * the built-in list until the CMS answers.
 */
export function useCaseStudies() {
  const { store, loading } = useCMS();
  return useMemo(
    () => buildPortfolio(!loading && store["cmsNewProjects"] ? getMergedProjects(store) : null),
    [store, loading],
  );
}
