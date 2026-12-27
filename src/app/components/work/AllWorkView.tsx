import type { PortfolioProject } from "../../data/portfolio";
import { ProjectCard } from "./ProjectCard";

// Columns out of 12, row by row. The seven-column places go to signature projects.
const RHYTHM = [7, 5, 5, 7, 4, 4, 4, 7, 5, 5, 7, 4, 4, 4, 7, 5, 5, 7, 7, 5];
const RATIO: Record<number, string> = { 7: "7 / 5", 5: "1 / 1", 4: "4 / 3" };

/**
 * Signature projects take the large places in the rhythm and the rest keep
 * their order around them, so the domains mix instead of repeating By Domain.
 */
function curate(projects: PortfolioProject[]): PortfolioProject[] {
  const signature = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  // Walk the other projects across domains rather than one domain at a time.
  const step = 3;
  const mixed = Array.from({ length: step }, (_, s) => others.filter((_, i) => i % step === s)).flat();
  return projects.map((_, i) => {
    const large = RHYTHM[i % RHYTHM.length] === 7;
    return ((large ? signature.shift() : mixed.shift()) ?? mixed.shift() ?? signature.shift())!;
  });
}

export function AllWorkView({ projects }: { projects: PortfolioProject[] }) {
  return (
    <div className="grid gap-y-10 md:grid-cols-12 md:gap-x-6 lg:gap-x-8 md:gap-y-16 lg:gap-y-20">
      {curate(projects).map((p, i) => {
        const span = RHYTHM[i % RHYTHM.length];
        return <ProjectCard key={p.id} project={p} span={span} ratio={RATIO[span]} compact={span !== 7} delay={(i % 3) * 0.1} showDomain />;
      })}
    </div>
  );
}
