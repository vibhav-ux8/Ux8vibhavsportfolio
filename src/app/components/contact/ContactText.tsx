import { contactPageDescription, contactPageTitle } from "../../data/pageDefaults";
import type { CMSKey } from "../../lib/cms";
import { createPageText } from "../PageText";

const KEYS: Record<string, CMSKey> = { title: "contactPageTitle", description: "contactPageDescription" };

/** The Contact page's title and statement, saved under the keys they have always had. */
export const { Provider: ContactTextProvider, Text, useContent: useContactContent } = createPageText({
  page: "contact page",
  read: (store) => ({ page: { title: contactPageTitle(store), description: contactPageDescription(store) } }),
  write: (_, draft) => Object.entries(draft.page ?? {}).map(([field, value]) => [KEYS[field], value]),
});
