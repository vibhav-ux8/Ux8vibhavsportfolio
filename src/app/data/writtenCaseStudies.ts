// Case studies whose words and pictures are kept here rather than in the CMS.
//
// Everything here goes on top of the project's CMS entry on its own page only.
// The Home and Work lists, and the page's address, still come from the CMS.

export interface CaseStudyImage {
  /** File in public/, without the .webp ending. A copy 1100 px wide sits beside it as <src>-1100.webp. */
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

/** `content` only marks the block as filled in; the case study page skips blocks without it. */
export type WrittenBlock =
  | { id: string; type: "text"; content: string }
  | { id: string; type: "list"; content: "list"; items: { term?: string; text: string }[] }
  | { id: string; type: "figures"; content: "figures"; images: CaseStudyImage[] };

export interface WrittenCaseStudy {
  title: string;
  description: string;
  category: string;
  year: string;
  role: string;
  /** Further details in the hero, after Role. */
  details: { label: string; value: string }[];
  coverImage: string;
  coverAlt: string;
  /** 1200x630 JPG for link previews. */
  shareImage: string;
  sectionsData: { id: string; title: string; content: WrittenBlock[] }[];
}

const text = (id: string, content: string): WrittenBlock => ({ id, type: "text", content });
const list = (id: string, items: { term?: string; text: string }[]): WrittenBlock => ({ id, type: "list", content: "list", items });
const figures = (id: string, ...images: CaseStudyImage[]): WrittenBlock => ({ id, type: "figures", content: "figures", images });

const PARV = "/work/parv-darshini";

const parvDarshini: WrittenCaseStudy = {
  title: "Parv Darshini",
  description: "The Indian lunisolar calendar, drawn as one wheel for each month",
  category: "IKS & Culture",
  year: "2022 onwards",
  role: "Designer",
  details: [
    { label: "Project", value: "Srijanalaya" },
    { label: "Created with", value: "Coolture Designs" },
  ],
  coverImage: `${PARV}/00-cover.webp`,
  coverAlt: "The Caitra 2084 wheel set over a painted cave, with an ice liṅga glowing inside the ring.",
  shareImage: `${PARV}/share.jpg`,
  sectionsData: [
    {
      id: "context",
      title: "Context",
      content: [
        text("context-text-1", "Most of us plan by the Gregorian date and celebrate by the tithi. The first is printed everywhere. The second sits in a pañcāṅga, in dense tables written for people who already know how to use them."),
        text("context-text-2", "So we ask when Dīpāvalī falls this year, and accept the answer. The reason stays hidden: a festival belongs to a position of the Moon, and the Moon does not keep our midnight."),
        figures("context-figure-1", {
          src: `${PARV}/01-context-kartika`, width: 2400, height: 1576,
          alt: "The Kārtika 2084 month wheel on a yellow ground, with festival names at the centre and rings for weekday, tithi, nakṣatra and date around them.",
          caption: "Kārtika 2084, 30 October to 28 November 2027.",
        }),
      ],
    },
    {
      id: "product-vision",
      title: "Product Vision",
      content: [
        text("vision-text-1", "Parv Darshini began in 2022 with one question. Could a person see the reason, without first learning to read a table?"),
        text("vision-text-2", "It had to be a working calendar first. It answers an ordinary question in seconds, and still rewards someone who stays with it for a year."),
        figures("vision-figure-1", {
          src: `${PARV}/02-vision-night-wheel`, width: 2000, height: 1500,
          alt: "The Kārtika 2084 month wheel on black, with a golden disc at its centre.",
          caption: "The night setting, with the Sun at the centre.",
        }),
      ],
    },
    {
      id: "user-research",
      title: "User Research",
      content: [
        list("research-list-1", [
          { term: "What is today?", text: "Find the white date, then read inwards: solar day, nakṣatra, tithi, weekday. One straight line gives all five." },
          { term: "When is the festival?", text: "Start at the centre. The name points to its day, and the ring beside it shows the tithi." },
          { term: "Where is the Moon?", text: "Follow the discs. The bright half runs down the right to pūrṇimā, the dark half climbs the left to amāvāsyā." },
        ]),
      ],
    },
    {
      id: "design-direction",
      title: "Design Direction",
      content: [
        text("direction-text-1", "Everything turns clockwise from a red flag at the top. Twelve degrees make one day, from sunrise to sunrise."),
        text("direction-text-2", "Colour belongs to the weekday, and it travels outwards: light at the centre, deeper in the tithi ring, deepest in the nakṣatra ring. A tithi rarely begins at sunrise, so its cell usually holds two colours. The change of colour is sunrise. The black line is the Moon. You can see the two disagree."),
        figures("direction-figure-1", {
          src: `${PARV}/04-design-direction-detail`, width: 1600, height: 1400,
          alt: "Close view of the Kārtika 2084 wheel, showing the weekday, tithi and nakṣatra rings and the dates 4, 5 and 6 November.",
          caption: "3 to 6 November 2027. On Thursday the 4th, the sixth tithi ends at about half past nine at night.",
        }),
      ],
    },
    {
      id: "methods-processes",
      title: "Methods & Processes",
      content: [
        text("methods-text-1", "For 2084 I rebuilt the wheel as a system. The Caitra wheel was settled first, degree by degree, and became the master for the other eleven months."),
        text("methods-text-2", "Each month is drawn from its data. Positions are computed for Goa with the Lahiri ayanāṁśa and counted from sunrise. Festivals are set separately, on the day they are usually kept."),
        text("methods-text-3", "Some rules only appeared in use. A tithi two hours long gets no number. A narrow nakṣatra sets its name upright. A month of 29 days stays open at the top."),
        figures("methods-figure-1",
          {
            src: `${PARV}/05-methods-caitra-2083`, width: 1400, height: 919,
            alt: "The Caitra 2083 month wheel, 19 March to 17 April, on a plain yellow ground.",
          },
          {
            src: `${PARV}/05-methods-caitra-2084`, width: 1800, height: 1182,
            alt: "The Caitra 2084 month wheel, 7 April to 6 May, set over a painted cave.",
          },
        ),
      ],
    },
    {
      id: "design-deliverables",
      title: "Design Deliverables",
      content: [
        text("deliverables-text-1", "Twelve month wheels for Vikram Samvat 2084, covering 355 days and 49 festivals and observances. Each is made as a high-resolution image, an editable vector and an outlined vector for print."),
        figures("deliverables-figure-1", {
          src: `${PARV}/06-deliverables-twelve-wheels-night`, width: 2400, height: 1860,
          alt: "All twelve month wheels of 2084 on black, in three rows of four. Seven close the circle and five stay open at the top.",
        }),
      ],
    },
    {
      id: "analysis-impact",
      title: "Analysis & Impact",
      content: [
        list("impact-list-1", [
          { text: "Five kinds of time can be read along a single line." },
          { text: "Across 2084 a tithi lasts from about 20 hours to nearly 27. Here that range is seen as width." },
          { text: "The length of the month is a shape: seven months close the circle, five leave it open." },
        ]),
      ],
    },
    {
      id: "future-scope",
      title: "Future Scope",
      content: [
        text("future-text-1", "A painted ground for each of the remaining eleven months. Editions computed for other cities. The same wheel in other Indian scripts. A living version that turns to the present tithi."),
      ],
    },
    {
      id: "credits",
      title: "Credits",
      content: [
        list("credits-list-1", [
          { term: "Project:", text: "Srijanalaya" },
          { term: "Design:", text: "Vibhav Kamat" },
          { term: "Created with:", text: "Coolture Designs" },
          { term: "Calculation and vector production, 2084 set:", text: "Claude, by Anthropic, under the designer’s direction" },
        ]),
      ],
    },
  ],
};

const WRITTEN: Record<string, WrittenCaseStudy> = {
  "parv-darshini": parvDarshini,
};

export const writtenCaseStudy = (id?: string): WrittenCaseStudy | undefined =>
  id && Object.hasOwn(WRITTEN, id) ? WRITTEN[id] : undefined;

/** Lays the written case study, if there is one, over the project's CMS entry. */
export function withWritten<T extends { id: string }>(project: T | undefined): T | undefined {
  const written = writtenCaseStudy(project?.id);
  if (!project || !written) return project;
  return {
    ...project,
    ...written,
    // The page prints these older fields as well as the sections, so leave them empty.
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    sectionTitles: undefined,
  };
}

/** A section's words as plain paragraphs, for the copy that search engines read. */
export function blockText(block: WrittenBlock): string[] {
  if (block.type === "text") return [block.content];
  if (block.type === "list") return block.items.map((i) => [i.term, i.text].filter(Boolean).join(" "));
  return [];
}
