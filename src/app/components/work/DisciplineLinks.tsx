import { Link } from "react-router";
import { DISCIPLINES, disciplineUrl } from "../../data/portfolio";

const byLength = [...DISCIPLINES].sort((a, b) => b.name.length - a.name.length);
// Longest first, so "AI Product Design" isn't read as "Product Design".
const NAMES = new RegExp(
  `(${byLength.map((d) => d.name.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")).join("|")})`,
);

/** The given text, unchanged, with each design category linked to its projects. */
export function DisciplineLinks({ text }: { text: string }) {
  return (
    <>
      {text.split(NAMES).map((part, i) => {
        const discipline = DISCIPLINES.find((d) => d.name === part);
        return discipline ? (
          <Link
            key={i}
            to={disciplineUrl(discipline.id)}
            className="text-foreground underline decoration-foreground/30 hover:decoration-foreground underline-offset-4 transition-colors duration-500"
          >
            {part}
          </Link>
        ) : (
          part
        );
      })}
    </>
  );
}
