import type { ReactNode } from "react";

// Renders the light inline markup used in blog text blocks:
// [text](url) links, **bold** and *italic*. Anything else stays plain text,
// so posts without markup render exactly as before.
const TOKEN =
  /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*|\[(\d+(?:\s?[–,-]\s?\d+)*)\]/g;

/**
 * `cite` draws a bracketed citation such as [3] or [10–11]. Without it, or when
 * it returns null, the citation stays as plain text.
 */
export function renderInline(text: string, keyPrefix = "md", cite?: (numbers: string, key: string) => ReactNode): ReactNode[] {
  const nodes: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const match of text.matchAll(TOKEN)) {
    const start = match.index ?? 0;
    if (start > last) nodes.push(text.slice(last, start));
    const key = `${keyPrefix}-${i++}`;
    const [, linkText, href, bold, italic, citation] = match;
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
      nodes.push(<strong key={key}>{renderInline(bold, key, cite)}</strong>);
    } else if (italic !== undefined) {
      nodes.push(<em key={key}>{italic}</em>);
    } else if (citation !== undefined) {
      nodes.push(cite?.(citation, key) ?? match[0]);
    }
    last = start + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}
