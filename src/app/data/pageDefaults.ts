// Default page titles and descriptions, used when the admin CMS has no saved
// value. Shared by the pages and by api/page-meta.ts (link previews), so keep
// this file free of React and asset imports.

export const DEFAULT_BLOG_TITLE = "Insights & Thinking";
export const DEFAULT_BLOG_DESC = "Thoughts on design leadership, systems thinking, AI ethics, accessibility, and building products that serve the public good.";

export const DEFAULT_WORK_TITLE = "Selected Work & Research";
export const DEFAULT_WORK_DESC = "An interdisciplinary design practice spanning technology, society, culture and the future of design — exploring how design can shape artefacts, systems, knowledge and human possibilities.";

// The Work page's text before it was reorganised. The CMS may still hold it, so
// a saved value equal to one of these counts as "not customised".
const PREVIOUS_WORK_TEXT = [
  "Work",
  "Case studies demonstrating strategic product design, systems thinking, and measurable impact across AI platforms, enterprise tools, and public-sector digital services.",
];

const customised = (value: unknown, fallback: string): string =>
  typeof value === "string" && value.trim() && !PREVIOUS_WORK_TEXT.includes(value.trim()) ? value : fallback;

export const workPageTitle = (store: Record<string, any>) => customised(store["workPageTitle"], DEFAULT_WORK_TITLE);
export const workPageDescription = (store: Record<string, any>) => customised(store["workPageDescription"], DEFAULT_WORK_DESC);

export const DEFAULT_CONTACT_TITLE = "Get in Touch";
export const DEFAULT_CONTACT_DESC = "I'm always interested in hearing about new opportunities, collaborations, or just connecting with fellow designers and product leaders. Feel free to reach out.";

// Title and description of the homepage in search results and link previews.
export const DEFAULT_HOME_HEADING = "Design leader and educator";
export const DEFAULT_HOME_SUBTITLE = "An interdisciplinary design practice at the intersection of technology, society, culture and education.";

export const DEFAULT_ABOUT_LEAD = "I have always been curious about the relationship between humans, technology, the times and environments we live in.";

// About page text, used when the admin CMS has no saved value.
export const DEFAULT_ABOUT_DATA = {
  hero: {
    name: "Vibhav Kamat",
    lead: DEFAULT_ABOUT_LEAD,
    journey: "My journey in design has been shaped by observing how people interact with systems—social, cultural, and technological.",
    location: "Goa, India",
    education1: "M.Des (New Media)",
    education1Sub: "National Institute of Design, Gujarat",
    education2: "B.F.A (Applied Art)",
    education2Sub: "Goa College of Art, Goa",
    focus: "AI Systems, Governance, Nation Building"
  },
  biography: {
    background1: "I graduated from Goa College of Art, where I studied Applied Art and Audio-Visual Communication, and later continued my Master's journey with the National Institute of Design (NID) as part of the New Media Design program. These experiences helped me explore design not merely as visual expression, but as a way of understanding complex relations and interactions between people, technology, policy, economy and culture.",
    background2: "Growing up in Antruz Mahal in Goa, a region deeply rooted in cultural traditions and the temple ecosystem, gave me a unique exposure to an integral and rhythmic community life, social networks and profound meanings. Observing everyday life in such a culturally rich environment cultivated a deep curiosity about nature, ancestral wisdom, human behavior, and the philosophy of technology.",
    practice1: "Over the years, my work has taken me into the technology sector across critical domains related to nation-building and security. Working with law enforcement agencies, governance systems, and intelligence contexts, I have been involved in designing AI and machine-learning driven tools for high-pressure environments, where decisions carry real-world consequences.",
    practice2: "These experiences shaped my perspective on technology, not just as innovation, but as responsibility. Designing for such contexts requires clarity, resilience, and a deep understanding of how emerging exponential technologies affect people and institutions.",
    pullQuote: "My interest lies in building ideas and systems that matter over the long duration, tools and experiences that contribute meaningfully to society, governance, collective progress and prosperity.",
    closing: "With the impact of AI tools, the domain of design has evolved from research, synthesis, ideation, prototyping and more to direct building, observation and refinement, whereas only some fundamental aspects of human realities remain constant."
  },
  designApproach: {
    heading: "Creating scalable solutions through strategic thinking, collaborative leadership, and inclusive design practices.",
    principle1Title: "Strategic Systems Thinking",
    principle1Desc: "I design at the intersection of user needs, business goals, and technical constraints—creating scalable solutions that serve diverse stakeholders across complex organizations.",
    principle2Title: "Cross-Functional Leadership",
    principle2Desc: "Leading design across product, engineering, and executive teams—driving alignment through clear communication, collaborative workshops, and data-informed decision making.",
    principle3Title: "Inclusive by Design",
    principle3Desc: "Championing accessibility and inclusive design practices—ensuring that digital products serve everyone, especially underserved and vulnerable populations."
  }
};
