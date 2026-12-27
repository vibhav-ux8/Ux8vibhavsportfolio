// Default page titles and descriptions, used when the admin CMS has no saved
// value. Shared by the pages and by api/page-meta.ts (link previews), so keep
// this file free of React and asset imports.

export const DEFAULT_BLOG_TITLE = "Essays & Publications";
export const DEFAULT_BLOG_DESC = "On design, consequence, knowledge and the formation of designers.";

export const DEFAULT_WORK_TITLE = "Selected Work & Research";
export const DEFAULT_WORK_DESC = "An interdisciplinary design practice spanning technology, society, culture and the future of design — exploring how design can shape artefacts, systems, knowledge and human possibilities.";

export const DEFAULT_CONTACT_TITLE = "Conversations that advance design.";
export const DEFAULT_CONTACT_DESC = "I welcome conversations with individuals, institutions and interdisciplinary teams exploring consequential questions in design, technology, society, culture and education.";

// The pages' text before they were redesigned. The CMS may still hold it, so a
// saved value equal to one of these counts as "not customised".
const PREVIOUS_TEXT = [
  "Work",
  "Case studies demonstrating strategic product design, systems thinking, and measurable impact across AI platforms, enterprise tools, and public-sector digital services.",
  "Insights & Thinking",
  "Thoughts on design leadership, systems thinking, AI ethics, accessibility, and building products that serve the public good.",
  "Get in Touch",
  "I'm always interested in hearing about new opportunities, collaborations, or just connecting with fellow designers and product leaders. Feel free to reach out.",
];

const customised = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.trim() && !PREVIOUS_TEXT.includes(value.trim()) ? value : fallback;

export const workPageTitle = (store: Record<string, any>) => customised(store["workPageTitle"], DEFAULT_WORK_TITLE);
export const workPageDescription = (store: Record<string, any>) => customised(store["workPageDescription"], DEFAULT_WORK_DESC);
export const blogPageTitle = (store: Record<string, any>) => customised(store["blogPageTitle"], DEFAULT_BLOG_TITLE);
export const blogPageDescription = (store: Record<string, any>) => customised(store["blogPageDescription"], DEFAULT_BLOG_DESC);
export const contactPageTitle = (store: Record<string, any>) => customised(store["contactPageTitle"], DEFAULT_CONTACT_TITLE);
export const contactPageDescription = (store: Record<string, any>) => customised(store["contactPageDescription"], DEFAULT_CONTACT_DESC);

// Title and description of the homepage in search results and link previews.
export const DEFAULT_HOME_HEADING = "Design leader and educator";
export const DEFAULT_HOME_SUBTITLE = "An interdisciplinary design practice at the intersection of technology, society, culture and education.";
