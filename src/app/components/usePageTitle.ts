import { useEffect } from "react";

const SITE = "Vibhav Kamat";

/** Names the browser tab while a page is open, as api/page-meta.ts does for the first page served. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    if (!title) return;
    document.title = `${title} | ${SITE}`;
    return () => { document.title = SITE; };
  }, [title]);
}
