import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useAdminView } from "../contexts/AdminViewContext";
import { useCMS } from "../contexts/CMSContext";
import type { CMSKey, CMSStore } from "../lib/cms";

type Draft = Record<string, Record<string, string>>;

interface PageTextOptions<T> {
  /** Name of the page on the save button. */
  page: string;
  /** The page's words: the CMS's where saved, the defaults elsewhere. */
  read: (store: CMSStore) => T;
  /** Where an admin's edits are saved. */
  write: (store: CMSStore, draft: Draft) => [CMSKey, unknown][];
}

/**
 * In-place editing for a page's text. Returns a Provider to wrap the page in,
 * and a Text component for each piece of text. Visitors get plain text; a
 * signed-in admin can click any piece and change it.
 */
export function createPageText<T extends { [K in keyof T]: Record<string, string> }>({ page, read, write }: PageTextOptions<T>) {
  const Context = createContext<{ content: T; edit: (section: string, field: string, value: string) => void } | null>(null);

  function Provider({ children }: { children: ReactNode }) {
    const { isAdminView } = useAdminView();
    const { store, loading, setStore } = useCMS();
    const [draft, setDraft] = useState<Draft>({});
    const changed = Object.keys(draft).length > 0;

    const saved = read(store);
    const content = changed
      ? (Object.fromEntries(Object.entries(saved).map(([k, v]) => [k, { ...(v as object), ...draft[k] }])) as T)
      : saved;

    const edit = (section: string, field: string, value: string) =>
      setDraft((d) => ({ ...d, [section]: { ...d[section], [field]: value } }));

    const save = async () => {
      for (const [key, value] of write(store, draft)) await setStore(key, value);
      setDraft({});
    };

    return (
      <Context.Provider value={{ content, edit }}>
        {children}
        {isAdminView && !loading && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 bg-foreground text-background pl-5 pr-2 py-2 shadow-lg">
            <span className="text-sm">Click any outlined text to edit it</span>
            <button onClick={save} disabled={!changed} className="px-4 py-2 text-sm bg-background text-foreground disabled:opacity-50">
              {changed ? `Update ${page}` : "No changes"}
            </button>
          </div>
        )}
      </Context.Provider>
    );
  }

  function useContent() {
    const value = useContext(Context);
    if (!value) throw new Error(`The text of the ${page} must be used within its provider`);
    return value;
  }

  /** One piece of the page's text. Editable in place in the admin view. */
  function Text<S extends keyof T & string>({ section, field }: { section: S; field: keyof T[S] & string }) {
    const { isAdminView } = useAdminView();
    const { content, edit } = useContent();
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

  return { Provider, Text, useContent };
}

/** For a page whose words are saved together, as { page: { section: { field } } } under one key. */
export function writeUnder(key: CMSKey) {
  return (store: CMSStore, draft: Draft): [CMSKey, unknown][] => {
    const saved = store[key] ?? {};
    const page = { ...(saved.page ?? {}) };
    for (const [section, fields] of Object.entries(draft)) page[section] = { ...page[section], ...fields };
    return [[key, { ...saved, page }]];
  };
}
