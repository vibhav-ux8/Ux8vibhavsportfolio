import React, { useEffect, useState } from "react";
import type { Area } from "../lib/areas";

// Renders the essay Markdown produced by scripts/build_essays.py:
// ## headings, paragraphs, - and 1. lists, ![](images), **bold**, *italic*,
// [links](url), and boxes opened by ":::principles|case|brief Title" and closed by ":::".

function inline(text: string, keyBase: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\*(.+?)\*|\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const key = `${keyBase}-${i++}`;
    if (m[1] !== undefined) out.push(<strong key={key} className="font-semibold text-foreground">{inline(m[1], key)}</strong>);
    else if (m[2] !== undefined) out.push(<em key={key}>{inline(m[2], key)}</em>);
    else {
      const href = m[4];
      const external = /^https?:/.test(href);
      out.push(
        <a key={key} href={href} className="underline underline-offset-2 hover:text-primary"
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
          {m[3]}
        </a>
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Block =
  | { kind: "h"; text: string }
  | { kind: "p"; text: string }
  | { kind: "img"; src: string }
  | { kind: "ol" | "ul"; items: string[] }
  | { kind: "box"; variant: string; title: string; children: Block[] };

function parse(lines: string[]): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push({ kind: "p", text: para.join(" ") });
    para = [];
  };
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) { flush(); continue; }
    const box = line.match(/^:::(\w+)\s+(.*)$/);
    if (box) {
      flush();
      const inner: string[] = [];
      i++;
      while (i < lines.length && lines[i].trim() !== ":::") inner.push(lines[i++]);
      blocks.push({ kind: "box", variant: box[1], title: box[2], children: parse(inner) });
      continue;
    }
    if (line.startsWith("## ")) { flush(); blocks.push({ kind: "h", text: line.slice(3) }); continue; }
    const img = line.match(/^!\[[^\]]*\]\(([^)]+)\)$/);
    if (img) { flush(); blocks.push({ kind: "img", src: img[1] }); continue; }
    const li = line.match(/^(\d+\.|-)\s+(.*)$/);
    if (li) {
      flush();
      const kind = li[1] === "-" ? "ul" : "ol";
      const prev = blocks[blocks.length - 1];
      if (prev && prev.kind === kind) prev.items.push(li[2]);
      else blocks.push({ kind, items: [li[2]] });
      continue;
    }
    para.push(line);
  }
  flush();
  return blocks;
}

function render(blocks: Block[], area: Area | undefined, keyBase = "b", ctx = { slug: "", briefs: 0 }): React.ReactNode[] {
  return blocks.map((b, i) => {
    const key = `${keyBase}${i}`;
    switch (b.kind) {
      case "h":
        return b.text === "Sources" ? (
          <h2 key={key} className="text-sm uppercase tracking-widest text-muted-foreground pt-8">Sources</h2>
        ) : (
          <h2 key={key} className="text-2xl md:text-3xl font-medium text-foreground pt-6">{b.text}</h2>
        );
      case "p":
        return <p key={key} className="text-base md:text-lg text-foreground/85 leading-relaxed">{inline(b.text, key)}</p>;
      case "img":
        return <img key={key} src={b.src} alt="" loading="lazy" className="w-full rounded-xl border border-border" />;
      case "ol":
      case "ul": {
        const List = b.kind === "ol" ? "ol" : "ul";
        return (
          <List key={key} className={`${b.kind === "ol" ? "list-decimal" : "list-disc"} pl-6 space-y-2 text-base md:text-lg text-foreground/85`}>
            {b.items.map((it, j) => <li key={j}>{inline(it, `${key}-${j}`)}</li>)}
          </List>
        );
      }
      case "box": {
        const label = { principles: "From first principles", case: "Case study", brief: "The brief" }[b.variant] ?? "";
        const title = b.title.replace(/^(From first principles|Case study|The brief):\s*/, "");
        const id = b.variant === "brief" ? `${ctx.slug}-brief-${++ctx.briefs}` : undefined;
        return (
          <aside key={key} id={id} className="scroll-mt-28 rounded-2xl p-6 md:p-8 space-y-4 border"
            style={{ background: area ? area.pastel.replace("rgb", "rgba").replace(")", ",0.35)") : undefined, borderColor: area?.pastel }}>
            <div className="text-xs uppercase tracking-widest font-medium" style={{ color: area?.deep }}>{label}</div>
            <h3 className="text-xl md:text-2xl font-medium text-foreground">{title}</h3>
            {render(b.children, area, `${key}-`, ctx)}
          </aside>
        );
      }
    }
  });
}

export function EssayBody({ url, area, slug }: { url: string; area?: Area; slug: string }) {
  const [text, setText] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    fetch(url)
      .then((r) => (r.ok ? r.text() : Promise.reject(r.status)))
      .then((t) => live && setText(t))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, [url]);
  useEffect(() => {
    if (!text || !window.location.hash) return;
    // Images above the target load lazily and shift the page, so scroll again once they settle.
    const go = () => document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    const timers = [50, 700, 1600].map((ms) => window.setTimeout(go, ms));
    return () => timers.forEach(clearTimeout);
  }, [text]);
  if (failed) return <p className="text-muted-foreground">This essay could not be loaded. Please refresh the page.</p>;
  if (text === null) return <p className="text-muted-foreground">Loading…</p>;
  return <div className="space-y-6">{render(parse(text.split("\n")), area, "b", { slug, briefs: 0 })}</div>;
}
