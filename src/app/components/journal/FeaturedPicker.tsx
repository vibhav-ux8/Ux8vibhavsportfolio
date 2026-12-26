import { useMemo, useState } from "react";
import { useCMS } from "../../contexts/CMSContext";
import { featuredEssays, publishedEssays, SERIES, type Featured } from "../../data/journal";

const FIELD = "mt-1.5 w-full px-3 py-2.5 bg-background border border-border rounded-lg text-[16px]";

/** Admin only: which essays the Writing page puts first. */
export function FeaturedPicker() {
  const { store, setStore } = useCMS();
  const posts = useMemo(() => publishedEssays(store), [store]);
  const saved = featuredEssays(store);
  const [draft, setDraft] = useState<Featured | null>(null);
  const value = draft ?? saved;
  const change = (part: Partial<Featured>) => setDraft({ ...value, ...part });

  const essays = (label: string, slug: string, pick: (slug: string) => void, optional = true) => (
    <label key={label} className="block text-[15px]">
      {label}
      <select value={slug} onChange={(e) => pick(e.target.value)} className={FIELD}>
        {optional && <option value="">None</option>}
        {posts.map((p) => <option key={p.slug} value={p.slug}>{p.title}</option>)}
      </select>
    </label>
  );

  return (
    <section aria-labelledby="featured-heading" className="mb-16 border-t border-foreground pt-5">
      <h2 id="featured-heading" className="text-[22px] font-medium tracking-[-0.02em]">Featured on the Writing page</h2>
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
        {essays("Main essay", value.lead, (lead) => change({ lead }), false)}
        {[0, 1, 2].map((n) =>
          essays(`Selection ${n + 1}`, value.selection[n] ?? "", (slug) => {
            const selection = [...value.selection];
            selection[n] = slug;
            change({ selection: selection.filter(Boolean) });
          }),
        )}
        <label className="block text-[15px]">
          Series
          <select value={value.series} onChange={(e) => change({ series: e.target.value })} className={FIELD}>
            <option value="">None</option>
            {Object.entries(SERIES).map(([id, s]) => <option key={id} value={id}>{s.title}</option>)}
          </select>
        </label>
      </div>
      {draft && (
        <div className="mt-5 flex gap-3 text-[15px]">
          <button onClick={async () => { await setStore("blogFeatured", draft); setDraft(null); }} className="px-4 py-2 bg-primary text-primary-foreground rounded-lg">Save</button>
          <button onClick={() => setDraft(null)} className="px-4 py-2 border border-border rounded-lg">Cancel</button>
        </div>
      )}
    </section>
  );
}
