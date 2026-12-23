import { Link } from "react-router";
import { DOMAINS, domainUrl } from "../../data/portfolio";

export type View = "domain" | "discipline" | "all";

const VIEWS: { id: View; label: string }[] = [
  { id: "domain", label: "By Domain" },
  { id: "discipline", label: "By Discipline" },
  { id: "all", label: "All Work" },
];

/** Stays below the site header while the visitor is among the projects. */
export function ViewSelector({ view, total }: { view: View; total: number }) {
  return (
    <div className="sticky top-20 z-40 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between">
        <nav aria-label="Ways to explore the work" className="flex gap-6 lg:gap-9">
          {VIEWS.map(({ id, label }) => (
            <Link
              key={id}
              to={`/work?view=${id}`}
              aria-current={view === id ? "true" : undefined}
              className={`relative py-4 text-[15px] lg:text-[17px] whitespace-nowrap transition-colors duration-500 after:absolute after:inset-x-0 after:-bottom-px after:h-[2px] after:bg-foreground after:origin-left after:transition-transform after:duration-700 after:ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:after:transition-none ${
                view === id
                  ? "text-foreground font-medium after:scale-x-100"
                  : "text-muted-foreground hover:text-foreground after:scale-x-0"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
        {view === "domain" ? (
          <nav aria-label="Jump to a domain" className="hidden sm:flex gap-1">
            {DOMAINS.map((d) => (
              <Link key={d.id} to={domainUrl(d.id)} aria-label={d.title} title={d.title} className="px-3 py-3 text-[15px] tabular-nums text-muted-foreground hover:text-foreground transition-colors duration-500">
                {d.number}
              </Link>
            ))}
          </nav>
        ) : view === "all" ? (
          <span className="hidden sm:block text-[15px] text-muted-foreground">{total} projects</span>
        ) : null}
      </div>
    </div>
  );
}
