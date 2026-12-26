// The homepage's own words. An admin can edit them on the page; edits are saved
// under cmsHomeData.page and win over these defaults. Keep this file free of
// React and asset imports: api/ uses it for the crawler version of the page.
//
// Everything stated here comes from the About page, the case studies or the
// essays. Proposals and work in progress are named as such.

export const DEFAULT_HOME_PAGE = {
  hero: {
    name: 'Vibhav Kamat',
    role: 'Design leader, practitioner, researcher and educator. UX8 is my individual practice.',
    line1: 'Designing systems.',
    line2: 'Advancing knowledge.',
    line3: 'Shaping futures.',
    statement: 'An interdisciplinary design practice at the intersection of technology, society, culture and education.',
    work: 'Explore Work & Research',
    about: 'About My Practice',
  },
  intro: {
    heading: 'Design as an interdisciplinary practice.',
    p1: 'I trained in applied art in Goa and in new media at the National Institute of Design. My early work was made for the eye and the hand: enterprise communication, public events, learning spaces for children.',
    p2: 'Then the work changed in kind. In financial technology, cybersecurity and law enforcement, an interface sits between evidence and a decision, and the person most affected by it may never see the screen. Designing there means deciding what a system may claim, what it must admit it does not know, and who remains answerable.',
    p3: 'Those questions do not end with a product. They lead to what a designer ought to know, which traditions that knowledge may come from, and how judgement is formed. I pursue them through research, writing and proposals for design education, alongside the practice that raised them.',
    leadership: 'Led the central design team at Pinaca Technologies: a design system shared by its security products, common documentation standards, and six designers mentored.',
    practice: 'Investigation platforms, a lunisolar calendar, a laterite cottage, a dining table. The materials change. The method does not.',
    research: 'Reading Indian philosophical traditions for their methods as much as their conclusions, and allowing projects to correct the theory.',
    education: 'Mentoring in practice, essays on how designers are formed, a course in development and a proposal for a design programme.',
  },
  work: {
    heading: 'Selected Work & Research',
    lead: 'Six projects across the range of the practice, each introduced by the idea it pursues.',
  },
  dimensions: {
    heading: 'Dimensions of Practice',
    lead: 'Different disciplines. Interconnected ways of thinking.',
  },
  domains: {
    heading: 'Four Domains of Inquiry',
    lead: 'The disciplines are how I practise design. The domains are where: the intellectual and societal territories the work belongs to. The projects are the evidence.',
  },
  beyond: {
    heading: 'Beyond the Practice of Design',
    lead: 'Five initiatives form one line of research. Philosophy proposes, a field tests, and what survives becomes something that can be taught. Then the teaching asks new questions of the philosophy.',
    note: 'These are inquiries in progress. Nothing here is an operating institution or a validated method, and each is described at the stage it has reached.',
  },
  essays: {
    heading: 'Essays & Publications',
    lead: 'On consequence, judgement and the formation of designers.',
  },
  record: {
    heading: 'What the inquiry rests on',
    lead: 'The research and the educational proposals come out of professional work. This is the record so far.',
  },
  closing: {
    heading: 'Conversations that advance design.',
    lead: 'I welcome correspondence from institutions, research groups and teams whose questions meet the ones on this page.',
  },
};

export type HomePageContent = typeof DEFAULT_HOME_PAGE;

export function homePageContent(store: Record<string, any>): HomePageContent {
  const saved = store['cmsHomeData']?.page ?? {};
  return Object.fromEntries(
    Object.entries(DEFAULT_HOME_PAGE).map(([section, text]) => [section, { ...text, ...(saved[section] ?? {}) }]),
  ) as HomePageContent;
}

/** The five initiatives, in the order the diagram draws them, left to right. */
export const INITIATIVES = [
  {
    id: 'dharmic-futures',
    role: 'Philosophical inquiry',
    text: 'Asks what design becomes when it is reasoned from Indian philosophy, and labels every idea by the kind of claim it makes.',
    link: 'Its concepts must survive a project before they are kept.',
  },
  {
    id: 'dharmic-design-pocketbook',
    role: 'Philosophical and pedagogical exploration',
    text: 'Turns that vocabulary into 108 sūtras short enough to be read aloud in a studio.',
    link: 'Its use with students is still to be tested.',
  },
  {
    id: 'kuteeram',
    role: 'Potential field laboratory',
    text: 'Tests the five elements as a planning tool on real land, with a local crew and laterite.',
    link: 'Field studios for design students are proposed here.',
  },
  {
    id: 'svadharma-school-of-design',
    role: 'Educational philosophy and institutional design',
    text: 'Works out how judgement might be formed: observe, practise, reflect, return.',
    link: 'A proposal, without students or accreditation.',
  },
  {
    id: 'ideas-power-and-policy',
    role: 'Curriculum development and civic education',
    text: 'Plans a course on how an idea becomes an institution, a rule and a daily life.',
    link: 'Storyboarded and sourced. Not yet taught.',
  },
];

/** What an essay is about, and the project it speaks to. Essays without an entry show their own category. */
export const ESSAY_NOTES: Record<string, { theme: string; project?: string; partOf?: string }> = {
  'designing-from-our-own-ground': { theme: 'Design philosophy', project: 'dharmic-futures' },
  'the-first-teachers': { theme: 'Design education', project: 'svadharma-school-of-design' },
  'training-designers-for-the-rooms-that-matter': { theme: 'Design education and institutions', project: 'svadharma-school-of-design' },
  'the-user-who-cannot-leave': { theme: 'Public systems and responsibility', project: 'predict' },
  'the-user-who-cannot-leave-part-2': { theme: 'Public systems and responsibility', partOf: 'the-user-who-cannot-leave' },
};

/** From the About page. */
export const CAREER = [
  { years: 'Since 2025', role: 'UI/UX Design Consultant', place: 'Goa', text: 'Strategy and product design for cybersecurity and governance. Clients include Pinaca Technologies / Saptang Labs and Coolture Design.' },
  { years: '2023–2025', role: 'Senior UI/UX Designer', place: 'Pinaca Technologies', text: 'Led the central design team for cybersecurity and investigative intelligence platforms.' },
  { years: '2022–2023', role: 'UI/UX & Product Designer', place: 'Folium Labs, Bengaluru', text: 'Blockchain and digital asset workflows, turned into task-led interfaces.' },
  { years: '2017–2020', role: 'Design Consultancy', place: 'Goa, Hyderabad and Chennai', text: 'Public events, interactive environments and learning spaces for children.' },
  { years: '2011–2013', role: 'Visual Designer', place: 'Cognizant Technology Solutions, Pune', text: 'Visual and communication design for enterprise clients.' },
];

export const EDUCATION = [
  { years: '2021–2022', role: 'PG Diploma in Public Leadership', place: 'Rashtram, Rishihood University' },
  { years: '2014–2017', role: 'M.Des, New Media', place: 'National Institute of Design' },
  { years: '2007–2011', role: 'B.F.A., Applied Arts', place: 'Goa College of Art' },
];

export const ENGAGEMENTS = [
  'Strategic design leadership',
  'Design research collaboration',
  'Academic and institutional engagement',
  'Curriculum development',
  'Mentorship and design education',
  'Interdisciplinary advisory work',
];
