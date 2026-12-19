import type { ReactNode } from "react";

// Renders the light inline markup used in blog text blocks:
// [text](url) links, **bold** and *italic*. Anything else stays plain text,
// so posts without markup render exactly as before.
const TOKEN =
  /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

export function renderInline(text: string, keyPrefix = "md"): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const key = `${keyPrefix}-${i++}`;
    const [, linkText, href, bold, italic] = match;
    if (linkText !== undefined && href !== undefined) {
      const external = /^https?:/.test(href);
      nodes.push(
        <a
          key={key}
          href={href}
          className="underline underline-offset-2 hover:text-primary"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {renderInline(linkText, key)}
        </a>
      );
    } else if (bold !== undefined) {
      nodes.push(<strong key={key}>{renderInline(bold, key)}</strong>);
    } else if (italic !== undefined) {
      nodes.push(<em key={key}>{italic}</em>);
    }
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
