import { aboutPageContent } from "../../data/aboutContent";
import { createPageText, writeUnder } from "../PageText";

/** The About page's words and, for a signed-in admin, their unsaved edits. */
export const { Provider: AboutTextProvider, Text } = createPageText({
  page: "About page",
  read: aboutPageContent,
  write: writeUnder("cmsAboutData"),
});
