// The About page's own words. An admin can edit them on the page; edits are
// saved under cmsAboutData.page and win over these defaults. Keep this file
// free of React and asset imports: api/ uses it for the crawler version.
//
// Everything stated here comes from the earlier About page, the published
// essays or the case studies. The earlier page's percentages (analyst time, UI
// consistency, release cycles) are left out until their method is documented.

import type { DisciplineId } from './portfolio';

export const DEFAULT_ABOUT_PAGE = {
  hero: {
    name: 'Vibhav Kamat',
    role: 'Design leader, practitioner, researcher and educator.',
    lead: 'I have always been curious about the relationship between people, technology, and the times and places we live in.',
    intro: 'That curiosity has taken me from visual communication to learning spaces for children, from financial software to systems used in investigation and security, and lately towards the education of designers. I work across technology, society, culture and education because the questions I care about rarely stay inside one of them.',
    location: 'Goa, Bengaluru and Pune, India',
  },
  formation: {
    heading: 'The Formation of a Design Practice',
    goaTitle: 'Antruz Mahal, Goa',
    goa1: 'I grew up in Antruz Mahal, a part of Goa whose community life is closely tied to its temples. My parents moved to town and sent me to an English-medium school, but the village never ceased to be part of my life. At the temples of Shree Navadurga in Madkai and Shree Mahalaxmi in Bandora I came to know the dīpa-stambha, the lamp-tower whose ledges hold flames on festival nights.',
    goa2: 'I had no language of design then, and I do not claim that a festival taught me one. What stayed with me was how a structure, a ritual, a season and a community belonged to one another. Years later, when I had learned to judge a screen, I noticed how little my criteria could say about what made that tower meaningful.',
    gcaTitle: 'Goa College of Art',
    gca: 'I studied applied art and audio-visual communication: visual communication, advertising, film-making and the fundamentals of design. It is where I learned to make things that other people have to be able to read.',
    nidTitle: 'National Institute of Design',
    nid: 'In New Media Design, Shri Jignesh Khakhar, who led the programme, gave me the freedom to discover what I was interested in. Making, working with materials and going into real environments were part of that education. My interests moved towards India itself, and towards the relations between people, technology, policy, economy and culture. What I carry from those years is a disposition towards the world more than a set of methods.',
    rashtramTitle: 'Rashtram, Rishihood University',
    rashtram: 'After several years of practice I went back to study public leadership: public policy, governance and the design of institutions in the Indian context. My work soon moved into regulated and public-facing systems, where those subjects are part of the design problem.',
    closing: 'Culture, environment, technology and behaviour reached me first as parts of one life, and only later as separate subjects. That is what interdisciplinary means in my work. A design problem seldom stays within the discipline that first describes it.',
  },
  evolution: {
    heading: 'The Evolution of Professional Practice',
    lead: 'The nature of the work has changed more than once. Each kind of work stayed with me after the next one began.',
    note: 'Solid lines mark documented roles and projects. Dotted lines mark a kind of work I continue to draw on.',
    consultantNature: 'Independent practice',
    consultant: 'I advise on product strategy and design for cybersecurity and governance, and work with Coolture Design on Indian timekeeping. My research and educational proposals have grown alongside this work.',
    pinacaNature: 'High-stakes systems and design leadership',
    pinaca: 'I led the central design team under the CTO. Much of our work concerned law enforcement and other institutions where an error is costly: investigation, social media risk, threat intelligence. The design question became what a system may claim, and what a person needs in order to judge that claim.',
    foliumNature: 'Digital products in finance',
    folium: 'At an early-stage blockchain company I led the visual language and interaction design of dashboards, workflows and user journeys, turning financial processes that are hard to picture into tasks people could complete.',
    consultancyNature: 'Experience and space',
    consultancy: 'Design left the page and entered rooms. I worked on public events, interactive environments and learning spaces for children, and led a conceptual design experiment, Game of Trust: Swayambhu Seed.',
    cognizantNature: 'Visual communication',
    cognizant: 'My first professional work was visual and communication design for enterprise clients, with contributions to brand consistency and the standardisation of digital systems.',
  },
  leadership: {
    heading: 'Leadership Through Design',
    lead: 'When I joined Pinaca Technologies in December 2023, engineers needed someone to design the screens. I was entrusted with the central design team, and with a larger task: to build the conditions in which good design could be done.',
    teamTitle: 'Forming a team',
    team: 'We assessed applicants on their curiosity about society, their communication and their readiness to work across languages and regions, as well as through design tests. I mentored six people, four junior designers and two interns, in craft, in the domain and in judgement: how to explain a decision, its assumptions and who might bear its consequences.',
    systemTitle: 'One design system, shared documentation',
    system: 'I led the design system that came to be used across three or more security products, and set common standards for documentation, so that a decision made well once did not have to be made again.',
    alignTitle: 'Bringing the human question forward',
    align: 'Projects tended to begin with what the technology could do. My part was to bring what the person needed into the conversation earlier, so that design, engineering and product were weighing the same problem and its competing requirements.',
    limitsTitle: 'Working where access is limited',
    limits: 'Operational rooms were often closed to us, for good reason. We simulated the pressures under which a system might be used, and treated what we learned as a way of finding our errors. A simulation is not the real room, and I asked the team to say so.',
    regulationTitle: 'Rules as design material',
    regulation: 'In regulated work, policy has to become behaviour. In Immune, every flag must be able to answer one question: why was this flagged? In Predict, a system without information must say that it has none.',
    mineTitle: 'What I answer for',
    mine: 'The direction of design, the design system and documentation standards, the forming of the team, and the design of Predict, Immune and Kavach as lead designer.',
    oursTitle: 'What we did together',
    ours: 'The products themselves. They were built by designers, engineers, product colleagues and the domain experts who corrected us.',
  },
  philosophy: {
    heading: 'What Guides My Practice',
    lead: 'Six propositions I keep returning to. Each was worked out in an essay or a project, and each remains open to correction.',
    p1Title: 'Design shapes relationships.',
    p1: 'The lamp-tower of my childhood serves people, and it also places them within an order larger than themselves. From ṛta I borrow a question to ask of anything I make: what larger order does this belong to, and does it sit rightly within it?',
    p2Title: 'Consequence demands rigour.',
    p2: 'Some people cannot leave the systems designed for them. Those who design such systems owe them stronger evidence, a way to object, and someone who answers when the system is wrong.',
    p3Title: 'Context comes before convention.',
    p3: 'Before the interface there is a room: its purpose, its interruptions, the authority a person holds and where that authority ends. At Kuteeram the same rule applies to land. A campus should earn its form from what is already there.',
    p4Title: 'Bend the machine, not the human.',
    p4: 'Technology is a means. Training and discipline should not become permanent substitutes for responsible design, and a capable system must still let a person question it.',
    p5Title: 'Inherited knowledge must bear load.',
    p5: 'Cultural and ecological knowledge deserves study, not quotation. My test for any Indian-inspired design is to remove the surface treatment and ask whether the decisions beneath it still reveal the philosophy.',
    p6Title: 'Judgement is formed by making.',
    p6: 'Much of what a designer knows cannot be handed over as information. It is learned at a table, with material in hand and someone willing to question the result. That is as true for the teacher as for the student.',
  },
  method: {
    heading: 'An Evolving Method',
    lead: 'I used to describe my method in three words: build, observe, refine. That cycle is still its engine. High-stakes work taught me what has to surround it.',
    inquiry: 'Understand the purpose, the people and the conditions before proposing anything.',
    framing: 'Say what the problem is, whose it is, and what a mistake would cost.',
    building: 'Make something early enough to be wrong cheaply: a sketch, a prototype, a full-size drawing.',
    observation: 'Watch what people and materials actually do with it.',
    evaluation: 'Ask what has been shown, what is still assumed, and who carries the risk.',
    refinement: 'Change what the evidence asks to be changed, then return to whichever stage it sends you to.',
    exploratory: 'When a mistake costs an afternoon, I build early. The prototype is often the quickest way to find the question.',
    consequential: 'When a mistake may cost someone their liberty, livelihood, safety or dignity, the weight moves. Domain research and framing come before building; validation, ethical review and governance come before release.',
    note: 'This is my own working method and it is still changing. The figure is illustrative: its proportions are not measurements, and the method has not been validated as a general framework.',
  },
  dimensions: {
    heading: 'Dimensions of Practice',
    lead: 'What I bring to a project, with the work that shows it.',
    form: 'Giving form',
    formText: 'Interfaces, objects and images that people can read and use.',
    direction: 'Setting direction',
    directionText: 'Deciding what should exist, and the shared rules that keep it coherent.',
    intelligence: 'Designing with intelligent systems',
    intelligenceText: 'Keeping a person able to understand, question and overrule what a system proposes.',
  },
  research: {
    heading: 'Research, Philosophy & Education',
    lead: 'Professional work left me with questions it could not answer by itself. What should a designer understand before being trusted with a public system? Which traditions can that understanding draw on? How is judgement formed?',
    p1: 'Dharmic Futures is where I study the concepts, and the Dharmic Design Pocketbook condenses them into sūtras for the studio. Kuteeram puts ideas on real land, with a building crew and a material that answer back.',
    p2: 'The Svadharma Design Programme asks how designers might be formed by work of this kind. Ideas, Power, and Policy plans one course in that direction. Teaching, in turn, will show which of the concepts are of use to anyone else.',
    p3: 'So far I have taught within practice, by mentoring designers at work. The programme and the course are proposals, and I would like to develop them with institutions, scholars and practitioners.',
  },
  record: {
    heading: 'Education and Credentials',
    tools: 'Figma, Adobe Creative Suite, prototyping tools and design system documentation.',
  },
  invitation: {
    work: 'Projects across four domains, from investigation platforms to a table.',
    writing: 'Essays on design, consequence and the formation of designers.',
    contact: 'For collaboration, teaching, research or a good disagreement.',
  },
};

export type AboutPageContent = typeof DEFAULT_ABOUT_PAGE;

export function aboutPageContent(store: Record<string, any>): AboutPageContent {
  const saved = store['cmsAboutData']?.page ?? {};
  return Object.fromEntries(
    Object.entries(DEFAULT_ABOUT_PAGE).map(([section, text]) => [section, { ...text, ...(saved[section] ?? {}) }]),
  ) as AboutPageContent;
}

/** Same order as CAREER in homeContent.ts, newest first. */
export const CAREER_NOTES = [
  { field: 'consultant', projects: ['parv-darshini'] },
  { field: 'pinaca', projects: ['predict', 'immune', 'kavach', 'manav'] },
  { field: 'folium', projects: [] },
  { field: 'consultancy', projects: [] },
  { field: 'cognizant', projects: [] },
] as const;

/**
 * When each kind of work entered the practice, and the years for which a role
 * or project documents it. Decimals are months: 2023.92 is December 2023.
 */
export const NOW = 2027;
export const STRANDS: { name: string; spans: [number, number][] }[] = [
  { name: 'Visual communication', spans: [[2011, 2013], [2022, NOW]] },
  { name: 'Experiential and spatial design', spans: [[2017, 2020], [2025, NOW]] },
  { name: 'Digital product design', spans: [[2022.5, NOW]] },
  { name: 'Complex enterprise systems', spans: [[2023.92, NOW]] },
  { name: 'Strategic design leadership', spans: [[2023.92, NOW]] },
  { name: 'AI-assisted decision environments', spans: [[2024, NOW]] },
  { name: 'Independent research and education', spans: [[2025, NOW]] },
];

/** Where each proposition was worked out. */
export const PROPOSITIONS = [
  { field: 'p1', essay: 'designing-from-our-own-ground', project: 'dharmic-futures' },
  { field: 'p2', essay: 'the-user-who-cannot-leave-part-2', project: 'predict' },
  { field: 'p3', essay: 'the-user-who-cannot-leave', project: 'kuteeram' },
  { field: 'p4', essay: 'the-user-who-cannot-leave-part-2', project: 'immune' },
  { field: 'p5', essay: 'designing-from-our-own-ground', project: 'parv-darshini' },
  { field: 'p6', essay: 'the-first-teachers', project: 'the-vyasa-table' },
] as const;

export const LEADERSHIP = ['team', 'system', 'align', 'limits', 'regulation'] as const;

/**
 * The method's six stages. `core` marks the original cycle; the two weights are
 * how much each kind of project leans on the stage (illustrative).
 */
export const STAGES = [
  { field: 'inquiry', name: 'Inquiry', core: false, exploratory: 0.5, consequential: 1 },
  { field: 'framing', name: 'Framing', core: false, exploratory: 0.46, consequential: 0.92 },
  { field: 'building', name: 'Building', core: true, exploratory: 1, consequential: 0.56 },
  { field: 'observation', name: 'Observation', core: true, exploratory: 0.86, consequential: 0.72 },
  { field: 'evaluation', name: 'Evaluation', core: false, exploratory: 0.5, consequential: 1 },
  { field: 'refinement', name: 'Refinement', core: true, exploratory: 0.8, consequential: 0.8 },
] as const;

/** The ten disciplines, gathered by what they are for. Names and links come from portfolio.ts. */
export const CAPABILITIES: { field: 'form' | 'direction' | 'intelligence'; disciplines: DisciplineId[] }[] = [
  { field: 'form', disciplines: ['ui-ux', 'product-design', 'visual-design'] },
  { field: 'direction', disciplines: ['strategic-design', 'design-systems', 'decision-platforms'] },
  { field: 'intelligence', disciplines: ['ai-product-design', 'agentic-ai-interfaces', 'human-ai-interaction', 'explainable-ai'] },
];

/** The five initiatives by the stage each has reached. */
export const RESEARCH_STAGES = [
  { stage: 'Ongoing research', projects: ['dharmic-futures'], text: 'Concepts under study. Each must survive a project before it is kept.' },
  { stage: 'Work in development', projects: ['dharmic-design-pocketbook', 'kuteeram'], text: 'The final edition is being merged, and the first cottage is under construction. Neither has yet been used for teaching.' },
  { stage: 'Proposed education', projects: ['svadharma-school-of-design', 'ideas-power-and-policy'], text: 'A programme in formation, without students or accreditation, and a course that is storyboarded but not yet taught.' },
] as const;

/** What each qualification covered. Same order as EDUCATION in homeContent.ts. */
export const EDUCATION_NOTES = [
  'India-centric public policy, governance systems and institutional design.',
  'A transdisciplinary programme across culture, technology and systems design.',
  'Visual communication, advertising, film-making and design fundamentals.',
];
