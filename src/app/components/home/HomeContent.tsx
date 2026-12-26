import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useAdminView } from "../../contexts/AdminViewContext";
import { useCMS } from "../../contexts/CMSContext";
import { homePageContent, type HomePageContent } from "../../data/homeContent";
import type { CMSKey } from "../../lib/cms";

type Section = keyof HomePageContent;
interface HomeContentValue {
  content: HomePageContent;
  edit: (section: Section, field: string, value: string) => void;
}

const HomeContent = createContext<HomeContentValue | null>(null);

/** Holds the homepage's words and, for a signed-in admin, their unsaved edits. */
export function HomeContentProvider({ children }: { children: ReactNode }) {
  const { isAdminView } = useAdminView();
  const { store, loading, setStore } = useCMS();
  const [draft, setDraft] = useState<Record<string, Record<string, string>>>({});
  const changed = Object.keys(draft).length > 0;

  const saved = homePageContent(store);
  const content = changed
    ? (Object.fromEntries(Object.entries(saved).map(([k, v]) => [k, { ...v, ...draft[k] }])) as HomePageContent)
    : saved;

  const edit: HomeContentValue["edit"] = (section, field, value) =>
    setDraft((d) => ({ ...d, [section]: { ...d[section], [field]: value } }));

  const save = async () => {
    const home = store["cmsHomeData"] ?? {};
    const page = { ...(home.page ?? {}) };
    for (const [section, fields] of Object.entries(draft)) page[section] = { ...page[section], ...fields };
    await setStore("cmsHomeData" as CMSKey, { ...home, page });
    setDraft({});
  };

  return (
    <HomeContent.Provider value={{ content, edit }}>
      {children}
      {isAdminView && !loading && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-foreground text-background pl-5 pr-2 py-2 shadow-lg">
          <span className="text-sm">Click any outlined text to edit it</span>
          <button onClick={save} disabled={!changed} className="px-4 py-2 text-sm bg-background text-foreground disabled:opacity-50">
            {changed ? "Update home page" : "No changes"}
          </button>
        </div>
      )}
    </HomeContent.Provider>
  );
}

export function useHomeContent() {
  const value = useContext(HomeContent);
  if (!value) throw new Error("useHomeContent must be used within HomeContentProvider");
  return value;
}

/** One piece of homepage text. Editable in place in the admin view. */
export function Text<S extends Section>({ section, field }: { section: S; field: keyof HomePageContent[S] & string }) {
  const { isAdminView } = useAdminView();
  const { content, edit } = useHomeContent();
  const value = content[section][field] as string;
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isAdminView && ref.current && ref.current.textContent !== value) ref.current.textContent = value;
  }, [isAdminView, value]);

  if (!isAdminView) return <>{value}</>;
  return (
    <span
      ref={ref}
      contentEditable
      suppressContentEditableWarning
      onClick={(e) => e.preventDefault()}
      onBlur={(e) => {
        const next = e.currentTarget.textContent ?? "";
        if (next !== value) edit(section, field, next);
      }}
      className="outline-1 outline-dashed outline-offset-4 outline-foreground/40 focus:outline-foreground"
    />
  );
}
