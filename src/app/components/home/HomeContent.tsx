import { homePageContent } from "../../data/homeContent";
import { createPageText, writeUnder } from "../PageText";

/** The homepage's words and, for a signed-in admin, their unsaved edits. */
export const { Provider: HomeContentProvider, Text, useContent: useHomeContent } = createPageText({
  page: "home page",
  read: homePageContent,
  write: writeUnder("cmsHomeData"),
});
