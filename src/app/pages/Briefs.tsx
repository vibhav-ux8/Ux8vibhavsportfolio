import { useMemo, useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import { studioBriefs } from "../data/essays";
import { AREAS, areaByKey } from "../lib/areas";

const PLACES = ["Goa", "Maharashtra", "Karnataka", "Gujarat", "Delhi", "pan-India"];

function Chip({ active, onClick, children, color }: { active: boolean; onClick: () => void; children: React.ReactNode; color?: string }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm transition-colors ${active ? "border-foreground bg-foreground text-background" : "border-border hover:border-foreground/40"}`}
    >
      {color && <span className="inline-block w-2.5 h-2.5 rounded-full mr-2 align-middle" style={{ background: color }} />}
      {children}
    </button>
  );
}

export default function Briefs() {
  const [area, setArea] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);
  const shown = useMemo(
    () => studioBriefs.filter((b) => (!area || b.area === area) && (!place || b.place === place)),
    [area, place]
  );
  const areasInUse = AREAS.filter((a) => studioBriefs.some((b) => b.area === a.key));

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-16">
        <motion.header initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-14 max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-medium mb-6">Studio Briefs</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            {studioBriefs.length} briefs for design studios, each built on a real, dated situation in India where
            people depend on a system they cannot leave. Every brief names the user, the design question, what
            students would make, partners to approach, and a 6 to 10 week teaching plan. Each one closes an essay.
          </p>
        </motion.header>

        <div className="space-y-4 mb-10">
          <div className="flex flex-wrap gap-2">
            <Chip active={!area} onClick={() => setArea(null)}>All areas</Chip>
            {areasInUse.map((a) => (
              <Chip key={a.key} active={area === a.key} onClick={() => setArea(area === a.key ? null : a.key)} color={a.pastel}>
                {a.name}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            <Chip active={!place} onClick={() => setPlace(null)}>All places</Chip>
            {PLACES.map((p) => (
              <Chip key={p} active={place === p} onClick={() => setPlace(place === p ? null : p)}>{p}</Chip>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">Showing {shown.length} of {studioBriefs.length} briefs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map((b) => {
            const a = areaByKey(b.area);
            return (
              <Link
                key={b.id}
                to={`/blog/${b.essaySlug}#${b.id}`}
                className="group flex flex-col rounded-2xl border border-border p-7 hover:shadow-xl hover:-translate-y-1 transition-all"
                style={{ borderTop: `6px solid ${a?.pastel}` }}
              >
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="inline-flex items-center gap-1"><MapPin size={14} />{b.place}</span>
                  <span className="inline-flex items-center gap-1"><Clock size={14} />{b.weeks} weeks</span>
                  <span style={{ color: a?.deep }}>{a?.name}</span>
                </div>
                <h2 className="text-xl font-medium mb-3">{b.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{b.question}</p>
                <p className="text-sm leading-relaxed mb-6"><span className="font-medium">The user: </span>{b.user}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium">
                  From the essay “{b.essayTitle}” <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </main>
      <Footer />
    </div>
  );
}
