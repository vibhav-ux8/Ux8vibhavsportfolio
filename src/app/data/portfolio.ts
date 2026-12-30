// The portfolio's classification: which domain each project belongs to, which
// of the homepage's design categories it demonstrates, and how prominently the
// Work page shows it. Every view (By Domain, By Discipline, All Work, the
// homepage index and the crawler pages in api/) is generated from this file.
//
// Project content stays in the CMS. Titles and descriptions here are only what
// the page shows until the CMS answers, or if it can't be reached; whatever is
// saved in the CMS wins. Keep this file free of React and asset imports: the
// edge functions in api/ use it too.
//
// To add a project: publish it in the CMS, then add an entry to PROJECTS with
// the same id. Until then it appears in All Work and By Discipline, using the
// disciplines recorded in the CMS.

export type DomainId = 'technology' | 'society' | 'culture' | 'philosophy';

export interface Domain {
  id: DomainId;
  number: string;
  title: string;
  statement: string;
  introduction: string;
}

export const DOMAINS: Domain[] = [
  {
    id: 'technology',
    number: '01',
    title: 'Technology, Intelligence & Complex Systems',
    statement: 'Designing for complexity, cognition and human judgement.',
    introduction:
      'The relationship between human intelligence, artificial intelligence, information environments, technological systems and decision-making.',
  },
  {
    id: 'society',
    number: '02',
    title: 'Society, Ecology & Public Systems',
    statement: 'Designing for collective wellbeing and ecological responsibility.',
    introduction:
      'The relationships between communities, institutions, natural environments, livelihoods and public-interest systems.',
  },
  {
    id: 'culture',
    number: '03',
    title: 'Culture, Knowledge & Material Innovation',
    statement: 'Translating inherited knowledge into contemporary possibilities.',
    introduction:
      'Cultural knowledge, material intelligence, Indian knowledge traditions, aesthetics and their contemporary design applications.',
  },
  {
    id: 'philosophy',
    number: '04',
    title: 'Design Philosophy, Education & Futures',
    statement: 'Advancing the theory, practice and pedagogy of design.',
    introduction:
      'The philosophical foundations of design, the formation of designers, educational methodologies and possible futures for the discipline.',
  },
];

export type DisciplineId =
  | 'ui-ux'
  | 'product-design'
  | 'visual-design'
  | 'strategic-design'
  | 'ai-product-design'
  | 'agentic-ai-interfaces'
  | 'human-ai-interaction'
  | 'explainable-ai'
  | 'design-systems'
  | 'decision-platforms';

export interface Discipline {
  id: DisciplineId;
  /** Exactly as written in the About text on the homepage. */
  name: string;
  /** The homepage names four disciplines, then six specialisations. */
  group: 'discipline' | 'specialisation';
  /** What the discipline means in this practice, and the case study that shows it. */
  practice: { text: string; project: string };
}

export const DISCIPLINES: Discipline[] = [
  { id: 'ui-ux', name: 'UI/UX', group: 'discipline',
    practice: { text: 'Revealing depth on demand, so that the head of a unit and a routine investigator can use the same system.', project: 'predict' } },
  { id: 'product-design', name: 'Product Design', group: 'discipline',
    practice: { text: 'Deciding with the material in hand, whether the material is software, laterite or timber.', project: 'kuteeram' } },
  { id: 'visual-design', name: 'Visual Design', group: 'discipline',
    practice: { text: 'Giving knowledge a form that can be read: a lunar month, drawn as a wheel.', project: 'parv-darshini' } },
  { id: 'strategic-design', name: 'Strategic Design', group: 'discipline',
    practice: { text: 'Settling what a thing should be before how it looks. Eleven services became four practices.', project: 'a-consultancy-rebuilt' } },
  { id: 'ai-product-design', name: 'AI Product Design', group: 'specialisation',
    practice: { text: 'Turning scattered digital evidence into one readable case.', project: 'predict' } },
  { id: 'agentic-ai-interfaces', name: 'Agentic AI Interfaces', group: 'specialisation',
    practice: { text: 'If there is no information, the system must say so. A confident guess is dangerous.', project: 'predict' } },
  { id: 'human-ai-interaction', name: 'Human-AI Interaction', group: 'specialisation',
    practice: { text: 'Guidance that says what to do now, why, and what to watch for.', project: 'krishak' } },
  { id: 'explainable-ai', name: 'Explainable AI (XAI)', group: 'specialisation',
    practice: { text: 'Every flag must be able to answer one question: why was this flagged?', project: 'immune' } },
  { id: 'design-systems', name: 'Design Systems', group: 'specialisation',
    practice: { text: 'One shared language of components and rules, used across several security products.', project: 'immune' } },
  { id: 'decision-platforms', name: 'Data-Driven Decision Platforms', group: 'specialisation',
    practice: { text: 'Camera traps and patrol notes brought into one shared view, in time to act on.', project: 'aranya' } },
];

/** The homepage's own words for each group of categories. */
export const DISCIPLINE_GROUPS = {
  discipline: {
    label: 'Experience across',
    description: 'Digital products designed for scale, performance, and measurable impact.',
  },
  specialisation: {
    label: 'I specialise in',
    description:
      'Translating complex, high-stakes systems into intuitive, secure, and trust-centred user experiences built for global scalability.',
  },
} as const;

export interface PortfolioEntry {
  /** Same id as in the CMS; the case study lives at /work/<id>. */
  id: string;
  title: string;
  /** Use this title even while the CMS still holds an older one. */
  titleWins?: boolean;
  description: string;
  year: string;
  domain: DomainId;
  disciplines: DisciplineId[];
  /** Only what the case study itself states. Leave out when it states nothing. */
  status?: string;
  /**
   * Leaves the project out of the homepage's lists, or out of the Work page's
   * as well. Its case study keeps its address, and the essays and the About
   * page can still link to it.
   */
  offList?: 'home' | 'everywhere';
  /** Signature projects lead their domain. */
  featured?: boolean;
  /** For projects on the homepage: what kind of work it is, and the question it pursues. */
  kind?: string;
  inquiry?: string;
  /** Base name of the images in public/work (<image>-640.webp, -1400.webp). */
  image: string;
  alt: string;
  /** Where crops keep hold of the picture, as a CSS object-position. */
  focus?: string;
  /** Columns out of 12, and picture shape, in the By Domain composition. */
  span: number;
  ratio: string;
  /** Sets the text beside the picture instead of below it. */
  aside?: boolean;
}

// Array order is display order, within a domain and in All Work.
export const PROJECTS: PortfolioEntry[] = [
  // 01 Technology, Intelligence & Complex Systems
  {
    id: 'predict',
    title: 'Predict',
    description: 'Comprehensive Investigation and Analysis Platform for Law Enforcement Agencies',
    year: '2024-2026',
    domain: 'technology',
    disciplines: [
      'ui-ux', 'product-design', 'strategic-design', 'ai-product-design', 'agentic-ai-interfaces',
      'human-ai-interaction', 'design-systems', 'decision-platforms',
    ],
    featured: true,
    kind: 'Professional project, with Pinaca Technologies',
    inquiry: 'Investigations slow down when the evidence overwhelms the investigator.',
    image: 'predict',
    alt: 'The building blocks of an investigation in Predict: eight kinds of evidence, each drawn as a symbol in five levels of risk',
    span: 12,
    ratio: '16 / 10',
    aside: true,
  },
  {
    id: 'immune',
    title: 'Immune',
    description: 'Comprehensive Social Media Threat Monitoring for Government Agencies and Enterprises',
    year: '2024-2026',
    domain: 'technology',
    disciplines: [
      'ui-ux', 'product-design', 'strategic-design', 'ai-product-design', 'explainable-ai',
      'design-systems', 'decision-platforms',
    ],
    kind: 'Professional project, with Pinaca Technologies',
    inquiry: 'The important signal is usually quiet, and the noise is not.',
    image: 'immune',
    alt: 'Three overlapping circles: social media intelligence, AI analytics and risk detection',
    span: 4,
    ratio: '5 / 6',
  },
  {
    id: 'kavach',
    title: 'Kavach',
    description: 'Defence-Grade Intelligence for Mission-Critical Security',
    year: '2026',
    domain: 'technology',
    disciplines: ['ui-ux', 'product-design', 'ai-product-design', 'decision-platforms'],
    image: 'kavach',
    alt: 'Three overlapping circles: cybersecurity, AI intelligence and zero trust',
    span: 4,
    ratio: '5 / 6',
  },
  {
    id: 'manav',
    title: 'Manav',
    description: 'AI-Powered Human Resource Management System for Safer Workplaces',
    year: '2026',
    domain: 'technology',
    disciplines: ['ui-ux', 'product-design', 'ai-product-design', 'decision-platforms'],
    image: 'manav',
    alt: 'Three overlapping circles: risk and behavioural intelligence, human resource management and multinational corporations',
    span: 4,
    ratio: '5 / 6',
  },

  // 02 Society, Ecology & Public Systems
  {
    id: 'aranya',
    title: 'Aranya',
    description: 'Designing Real-Time Monitoring Systems for Human–Wildlife Coexistence',
    year: '2024-2026',
    domain: 'society',
    disciplines: ['ui-ux', 'product-design', 'decision-platforms'],
    featured: true,
    kind: 'Independent project',
    inquiry: 'Conflict with wildlife is often a problem of late information.',
    image: 'aranya',
    alt: 'Generated image of a tiger walking towards the viewer through sunlit forest',
    span: 7,
    ratio: '4 / 3',
  },
  {
    id: 'kuteeram',
    title: 'Kuteeram',
    description: 'A rural campus designed from its own soil, water and craft.',
    year: '2025 onwards',
    domain: 'society',
    disciplines: ['product-design', 'strategic-design'],
    status: 'First cottage under construction',
    featured: true,
    kind: 'Work in development',
    inquiry: 'A campus should earn its form from what is already there.',
    image: 'kuteeram',
    alt: 'Concept visualisation of the laterite cottage at Kuteeram, with a deep tiled verandah under trees',
    span: 5,
    ratio: '4 / 5',
  },
  {
    id: 'krishak',
    title: 'Krishak',
    description: 'Shaping India’s Agriculture Through Intelligent Insights',
    year: '2025-2026',
    domain: 'society',
    disciplines: ['ui-ux', 'product-design', 'ai-product-design', 'human-ai-interaction', 'decision-platforms'],
    image: 'krishak',
    alt: 'Farmers crossing green paddy fields below a cloud-covered hill',
    span: 4,
    ratio: '4 / 3',
  },
  {
    id: 'a-robotic-orthopaedic-centre',
    title: 'A Robotic Orthopaedic Centre',
    description: 'Making a medical practice clear, honest and findable.',
    year: '2026',
    domain: 'society',
    disciplines: ['ui-ux', 'visual-design', 'design-systems'],
    status: 'Identity, website and content plan designed',
    image: 'a-robotic-orthopaedic-centre',
    focus: '0% 50%',
    alt: 'The centre’s colour and type system: teal for clarity, ink for reading, paper for calm',
    span: 4,
    ratio: '4 / 3',
  },
  {
    id: 'a-consultancy-rebuilt',
    title: 'A Consultancy, Rebuilt',
    description: 'From eleven services to four practices people can understand.',
    year: '2026',
    domain: 'society',
    disciplines: ['ui-ux', 'visual-design', 'strategic-design'],
    status: 'Offer, brand and website prototype designed',
    image: 'a-consultancy-rebuilt',
    alt: 'Diagram of eleven services converging into four practices',
    span: 4,
    ratio: '4 / 3',
  },

  // 03 Culture, Knowledge & Material Innovation
  {
    id: 'parv-darshini',
    title: 'Parv Darshini',
    description: 'Visual Reimagination of The Great Indian Lunisolar Calendar',
    year: '2022 onwards',
    domain: 'culture',
    disciplines: ['ui-ux', 'product-design', 'visual-design'],
    featured: true,
    kind: 'Independent project, with Coolture Design',
    inquiry: 'Time drawn as a circle, as the sky keeps it.',
    image: 'parv-darshini',
    alt: 'The month of Chaitra drawn as a wheel, with moon phases, lunar days and festivals around its rim',
    span: 8,
    ratio: '3 / 2',
  },
  {
    id: 'the-vyasa-table',
    title: 'The Vyāsa Table',
    description: 'A six-seat dining table where the joint does the thinking.',
    year: '2026',
    domain: 'culture',
    disciplines: ['product-design'],
    status: 'In production',
    kind: 'Furniture and digital fabrication',
    inquiry: 'Furniture for a coast that moves with every monsoon.',
    image: 'the-vyasa-table',
    alt: 'Dimensioned drawing of the table’s crossed wooden legs',
    span: 4,
    ratio: '1 / 1',
  },
  {
    id: 'kashi',
    title: 'Kāśī',
    description: 'The Game of Varṇāśrama. You win by letting go.',
    year: '2025 onwards',
    domain: 'culture',
    disciplines: ['product-design', 'visual-design'],
    status: 'Research and rules complete',
    featured: true,
    kind: 'Game design',
    inquiry: 'Most games reward gathering. Here even merit is weight.',
    image: 'kashi',
    alt: 'Line drawing of the city of Kāśī at night, with a boat crossing the river below the ghats',
    span: 12,
    ratio: '3 / 1',
  },
  {
    id: 'spiritual-light-arts',
    title: 'Spiritual Light Arts',
    description: 'Light as the material. Sūrya-Nārāyaṇa as the first study.',
    year: '2026',
    domain: 'culture',
    disciplines: ['product-design', 'visual-design'],
    status: 'First piece in production',
    image: 'spiritual-light-arts',
    alt: 'Digital study of a pierced brass-coloured disc, lit from behind',
    span: 4,
    ratio: '4 / 5',
  },
  {
    id: 'bharat-fabric-atlas',
    title: 'Bharat Fabric Atlas',
    description: 'A working map of India’s textiles, from motif to price.',
    year: '2026',
    domain: 'culture',
    disciplines: ['ui-ux', 'visual-design'],
    status: 'First edition complete',
    image: 'bharat-fabric-atlas',
    alt: 'Concept image of Lambani embroidery with mirrors and cowrie shells on red cloth',
    span: 8,
    ratio: '8 / 5',
  },

  // 04 Design Philosophy, Education & Futures
  // Dharmic Futures, Srujanalaya and the Svadharma Design Programme have their
  // own tiles on the homepage (independentInitiatives.ts), so the homepage does
  // not list them again as projects. The Work page does.
  {
    id: 'dharmic-futures',
    offList: 'home',
    title: 'Dharmic Futures',
    description: 'An inquiry into design from our own philosophical ground.',
    year: '2026',
    domain: 'philosophy',
    disciplines: ['ui-ux', 'visual-design', 'strategic-design'],
    status: 'Website designed',
    featured: true,
    kind: 'Independent research',
    inquiry: 'What does design look like when it is reasoned from Vedānta, Sāṅkhya, Tantra and Yoga?',
    image: 'dharmic-futures',
    alt: 'Two hands drawn in fine gold lines shaping a vessel on a turning wheel of symbols',
    span: 12,
    ratio: '2 / 1',
  },
  {
    id: 'svadharma-school-of-design',
    offList: 'home',
    title: 'Svadharma Design Programme',
    titleWins: true,
    description: 'A proposal for how designers could be formed.',
    year: '2025 onwards',
    domain: 'philosophy',
    disciplines: ['strategic-design'],
    status: 'Proposal in formation',
    featured: true,
    kind: 'Conceptual initiative',
    inquiry: 'Competence can be taught. Judgement must be exercised. Disposition must be cultivated.',
    image: 'svadharma-school-of-design',
    alt: 'Generated image of a stone colonnade, with sunlight falling between the pillars',
    span: 7,
    ratio: '4 / 3',
  },
  {
    id: 'rajmandala',
    title: 'Rajmandala',
    description: 'Bharat as the Axis: Architecting the Geometry of Power',
    year: '2026',
    domain: 'philosophy',
    disciplines: ['ui-ux', 'product-design', 'decision-platforms'],
    featured: true,
    image: 'rajmandala',
    alt: 'Three overlapping circles: strategic philosophy, data and visualisation, and geopolitical intelligence',
    span: 5,
    ratio: '1 / 1',
  },
  {
    id: 'srijanalaya',
    offList: 'home',
    title: 'Srujanalaya',
    description: 'A digital house for a community of makers.',
    year: '2026',
    domain: 'philosophy',
    disciplines: ['ui-ux', 'visual-design', 'strategic-design'],
    status: 'Website designed',
    image: 'srijanalaya',
    alt: 'The Viśvakarmā emblem: a lotus inside an arch, surrounded by the maker’s five tools',
    span: 5,
    ratio: '4 / 5',
  },
  {
    id: 'dharmic-design-pocketbook',
    title: 'Dharmic Design Pocketbook',
    description: '108 sūtras on the act of making.',
    year: '2026',
    domain: 'philosophy',
    disciplines: ['visual-design'],
    status: 'Final edition being finalised',
    kind: 'Book, typography and pedagogy',
    inquiry: 'Design books explain. Few accompany.',
    image: 'dharmic-design-pocketbook',
    alt: 'The book’s hundred line figures laid out in rows',
    span: 7,
    ratio: '4 / 3',
  },
  {
    id: 'ideas-power-and-policy',
    offList: 'everywhere',
    title: 'Ideas, Power, and Policy',
    description: 'A video course on how ideas become the rules we live by.',
    year: 'In development',
    domain: 'philosophy',
    disciplines: ['visual-design', 'strategic-design'],
    status: 'Storyboards complete',
    image: 'ideas-power-and-policy',
    alt: 'Schematic of the course: three modules, nine chapters and their storyboard rows',
    span: 7,
    ratio: '3 / 2',
  },
];

/** One project as every view shows it: classification from here, content from the CMS. */
export interface PortfolioProject extends Omit<PortfolioEntry, 'domain' | 'image'> {
  domain?: DomainId;
  url: string;
  image?: string;
  /** The CMS picture, for projects without one in public/work. */
  thumbnail?: string;
}

interface CmsProject {
  id: string;
  title: string;
  description: string;
  year?: string;
  sector?: string | string[];
  thumbnail?: string;
  archived?: boolean;
}

// CMS disciplines that have a direct equivalent among the homepage categories.
const FROM_CMS_DISCIPLINE: Record<string, DisciplineId> = {
  'UI-UX Design': 'ui-ux',
  'Product Design': 'product-design',
};

// Same rule as the sitemap: test entries in the CMS aren't portfolio work.
const PLACEHOLDER_TITLE = /^\s*(test|untitled|demo)\b/i;

/** The title a project is listed under: the CMS's, unless its entry here wins. */
export function listedTitle(id: string, cmsTitle = ''): string {
  const entry = PROJECTS.find((e) => e.id === id);
  return entry && (entry.titleWins || !cmsTitle) ? entry.title : cmsTitle;
}

/**
 * Every project with a case study, including those off the project lists.
 * @param cms The CMS projects, or null while it loads or if it is unreachable.
 */
export function buildPortfolio(cms: CmsProject[] | null): PortfolioProject[] {
  const saved = new Map((cms ?? []).map((p) => [p.id, p]));
  const listed = PROJECTS.filter((e) => !cms || saved.has(e.id)).map((entry) => {
    const p = saved.get(entry.id);
    return {
      ...entry,
      title: listedTitle(entry.id, p?.title),
      description: p?.description || entry.description,
      year: p?.year || entry.year,
      url: `/work/${entry.id}`,
    };
  });

  const known = new Set(PROJECTS.map((e) => e.id));
  const unlisted = [...saved.values()]
    .filter((p) => !known.has(p.id) && p.title && !PLACEHOLDER_TITLE.test(p.title))
    .map((p) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      year: p.year ?? '',
      disciplines: [p.sector ?? []].flat().flatMap((s) => FROM_CMS_DISCIPLINE[s] ?? []),
      thumbnail: p.thumbnail,
      alt: '',
      span: 4,
      ratio: '4 / 3',
      url: `/work/${p.id}`,
    }));

  return [...listed, ...unlisted].filter((p) => !saved.get(p.id)?.archived);
}

/** Whether the homepage, or the Work page, lists a project. */
export function isListed(id: string, page: 'home' | 'work'): boolean {
  const offList = PROJECTS.find((e) => e.id === id)?.offList;
  return !offList || (page === 'work' && offList === 'home');
}

export const domainById = (id?: string | null) => DOMAINS.find((d) => d.id === id);
export const disciplineById = (id?: string | null) => DISCIPLINES.find((d) => d.id === id);
export const disciplineUrl = (id: DisciplineId) => `/work?discipline=${id}`;
export const domainUrl = (id: DomainId) => `/work?domain=${id}`;
