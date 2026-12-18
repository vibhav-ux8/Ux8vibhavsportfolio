import predictThumbnail from "figma:asset/e929fd97ca6cf96cdf890fac8668f5c1bf76e312.png";
import predictLogoOverlay from "figma:asset/805085f5019797d0c845ddc4bb7cea53d9066e58.png";
import predictContextImage from "figma:asset/485b0e9763c9f09882949ad898f424a052b9318a.png";
import kavachThumbnail from "figma:asset/45e5cd2d6bc059c07d9741ad2d8d8c8a2b4816ac.png";
import kavachLogoOverlay from "figma:asset/585b3b78ebd78bd8195037b7d052c0617ba5ed56.png";
import immuneThumbnail from "figma:asset/67bc22aba19654ede810fd7ef233a8e777a29076.png";
import immuneLogoOverlay from "figma:asset/61524d725f7719b193079141feda829efdb07bee.png";
import type { CMSStore, CMSKey } from '../lib/cms';
import { AREAS } from '../lib/areas';

// Projects whose text was rewritten from CV facts (Dec 2026); their text always comes from code.
const CV_CHECKED = new Set(['ai-assisted-decision-platform', 'enterprise-design-system', 'healthcare-patient-portal']);

const isAreaCategory = (c: string | string[]) =>
  (Array.isArray(c) ? c : [c]).some((x) => AREAS.some((a) => a.name === x));

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  category: string | string[];
  sector: string | string[];
  thumbnail: string;
  logo?: string;
  logoOverlay?: string;
  coverImage?: string;
  year: string;
  role: string;
  context: string;
  research: string;
  designSystem: string;
  prototyping: string;
  outcome: string;
  icon: string;
  archived?: boolean;
  /** If set, the card opens this page (for example an essay) instead of a case study. */
  link?: string;
  images: {
    url: string;
    caption: string;
  }[];
}

export const projects: Project[] = [
  {
    id: "kuteeram",
    title: "Kuteeram",
    description: "Master plan, a 500 sq ft laterite model cottage and on-site delivery for a rural regeneration and ecotourism estate in Kalaburagi district, Karnataka.",
    tags: ["Master planning", "Vernacular architecture", "Site delivery"],
    category: "Land, place & making",
    sector: "Spatial Design",
    thumbnail: "/essays/img/013_1.jpg",
    icon: "Building",
    year: "Aug 2026 – present",
    role: "Lead Designer & Project Manager, Skyreach Villas",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/a-cottage-before-a-village",
  },
  {
    id: "kuteeram-internship",
    title: "Kuteeram Internship 2026",
    description: "The pilot of the Svadharma Design Programme: five tracks in ecotourism, agroforestry, vernacular architecture, livelihoods and documentation. I wrote the call and set up selection.",
    tags: ["Programme design", "Field learning", "Pedagogy"],
    category: "Teaching",
    sector: "Education",
    thumbnail: "/essays/img/014_1.jpg",
    icon: "GraduationCap",
    year: "Nov 2026 – present",
    role: "Programme designer",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/a-space-is-a-curriculum",
  },
  {
    id: "svadharma",
    title: "Svadharma Design Programme",
    description: "An Indic design education programme in development, with Kuteeram as its field campus. A founding framework sets out its philosophy, pedagogy and areas of practice.",
    tags: ["Curriculum", "Indic design", "Design education"],
    category: "Teaching",
    sector: "Education",
    thumbnail: "/essays/img/020_1.jpg",
    icon: "BookOpen",
    year: "2025 – present",
    role: "Building the programme",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/svadharma",
  },
  {
    id: "kashi",
    title: "Kashi — Game of Purushartha",
    description: "A board game on the Indic aims of life, set in Kashi, in which the four aims are the rules rather than the theme. Co-designed; ready for playtesting.",
    tags: ["Board game", "Play", "Indic frameworks"],
    category: "Play",
    sector: "Game Design",
    thumbnail: "/essays/img/012_1.jpg",
    icon: "Dice5",
    year: "Aug 2026 – present",
    role: "Co-designer",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/the-boat-comes-for-empty-hands",
  },
  {
    id: "game-of-trust",
    title: "Game of Trust — Swayambhu Seed",
    description: "A play-based experiment on trust that grew from my NID project, Swayambhu Life. Played at the Happiness Festival, Tanshikar Spice Farm, Netravali, Goa.",
    tags: ["Play", "Social capital", "NID"],
    category: "Play",
    sector: "Game Design",
    thumbnail: "/essays/img/018_1.jpg",
    icon: "Users",
    year: "2017 – 2022",
    role: "Designer",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/the-question-i-carried-out-of-nid",
  },
  {
    id: "cnc-table",
    title: "Eight tables before the first",
    description: "A CNC-cut birch-ply dining table, prototyped small before it was made full size.",
    tags: ["CNC fabrication", "Furniture", "Prototyping"],
    category: "Land, place & making",
    sector: "Product Design",
    thumbnail: "/essays/img/011_1.jpg",
    icon: "Hammer",
    year: "Sep – Oct 2026",
    role: "Designer and maker",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/eight-tables-before-the-first",
  },
  {
    id: "spiritual-light-arts",
    title: "Spiritual Light Arts",
    description: "Laser-cut, LED-lit acrylic artworks of sacred imagery, including a backlit Suryanarayana.",
    tags: ["Laser cutting", "Light art", "Indic imagery"],
    category: "Indic frameworks",
    sector: "Product Design",
    thumbnail: "/essays/img/015_1.jpg",
    icon: "Sun",
    year: "Sep 2026 – present",
    role: "Design lead",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/light-through-layers",
  },
  {
    id: "anandamath",
    title: "Anandamath: The Abbey of Bliss",
    description: "An AI-produced limited series adapting Bankim Chandra Chatterjee's novel. Proposal and shooting script written; in pre-production.",
    tags: ["AI film", "Adaptation", "Storytelling"],
    category: "AI & technology",
    sector: "Communication",
    thumbnail: "/essays/img/016_1.jpg",
    icon: "Film",
    year: "Oct 2026 – present",
    role: "Writer and director",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/when-making-becomes-cheap",
  },
  {
    id: "parv-darshini",
    title: "Parv Darshini",
    description: "An annual calendar of Indian festivals, designed with Coolture Design: the information design of plural time.",
    tags: ["Information design", "Calendar", "Festivals"],
    category: "Indic frameworks",
    sector: "Communication",
    thumbnail: "/essays/img/017_1.jpg",
    icon: "Calendar",
    year: "2023 – present",
    role: "Designer",
    context: "", research: "", designSystem: "", prototyping: "", outcome: "",
    images: [],
    link: "/blog/the-calendar-is-an-interface",
  },
  {
    id: "ai-assisted-decision-platform",
    title: "Predict",
    description: "Investigation and analysis platform for law enforcement agencies",
    tags: ["Law enforcement", "Investigative tools", "Case study", "Digital forensics"],
    category: "Public & national systems",
    sector: "UI-UX Design",
    thumbnail: predictThumbnail,
    logoOverlay: predictLogoOverlay,
    icon: "Search",
    year: "Dec 2023 – Feb 2026",
    role: "Senior UI/UX Designer, Lead of Central Design Team, Pinaca Technologies",
    context: "Predict helps investigators in law enforcement agencies gather, analyse and act on case information. Its users cannot leave it: the job is done on the tool they are given, often late and under pressure. I worked on it as lead of the central design team at Pinaca Technologies, and later as a consultant to Pinaca and Saptang Labs until February 2026.",
    research: "Most of the detail of this work is confidential, so this case study covers only the approach and public figures. The work started from how investigators actually move through a case: where they look first, what they check twice, and where the old screens slowed them down.",
    designSystem: "Predict shares one design system with Pinaca's other products. Across three or more products it brought about 40% fewer UI inconsistencies and release cycles that were 20–25% faster.",
    prototyping: "I redesigned the investigative dashboards and the case-management flows, then reviewed them through a structured critique framework I built with the team. The framework was adopted across three products and cut rework by about 30%.",
    outcome: "The redesigned dashboards cut analyst task time by 25–35%, and the case-management flows cut navigation steps by 30%. The essays \"The User Who Cannot Leave\" and \"The Operator's Console\" grew from this work.",
    images: [
      {
        url: predictContextImage,
        caption: "AI-powered investigation platform interface for law enforcement agencies"
      }
    ]
  },
  {
    id: "enterprise-design-system",
    title: "Immune",
    description: "Social media threat monitoring for government agencies and enterprises",
    tags: ["Brand Security", "Social Media", "5G warfare", "Case study"],
    category: "Public & national systems",
    sector: "UI-UX Design",
    thumbnail: immuneThumbnail,
    logoOverlay: immuneLogoOverlay,
    icon: "Shield",
    year: "Dec 2023 – Feb 2026",
    role: "Senior UI/UX Designer, Lead of Central Design Team, Pinaca Technologies",
    context: "Immune monitors social media for threats on behalf of government agencies and enterprises. Its analysts watch fast-moving streams and must decide quickly what needs attention. I worked on it as part of Pinaca's central design team.",
    research: "The detail of this work is confidential. This case study covers only the approach and figures that are public.",
    designSystem: "Immune was one of the three or more products brought onto Pinaca's unified design system. Across them the system brought about 40% fewer UI inconsistencies and release cycles that were 20–25% faster.",
    prototyping: "Screens were reviewed through the shared critique and UX review framework, which cut rework by about 30% across products.",
    outcome: "One consistent visual and interaction language across Pinaca's monitoring products. That makes it easier for analysts who move between tools, and faster for the team to ship.",
    images: [
      {
        url: immuneThumbnail,
        caption: "Token-based architecture enabling theme customization and white-label flexibility"
      },
      {
        url: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1200&q=80",
        caption: "Component library documentation with accessibility guidelines and code examples"
      }
    ]
  },
  {
    id: "healthcare-patient-portal",
    title: "Kavach",
    description: "Digital threat monitoring for enterprises and government organisations",
    tags: ["Cybersecurity", "Zero-Trust"],
    category: "Public & national systems",
    sector: "UI-UX Design",
    thumbnail: kavachThumbnail,
    logoOverlay: kavachLogoOverlay,
    icon: "ShieldCheck",
    year: "Dec 2023 – Feb 2026",
    role: "Senior UI/UX Designer, Lead of Central Design Team, Pinaca Technologies",
    context: "Kavach monitors digital threats for enterprises and government organisations. I worked on it as part of Pinaca's central design team.",
    research: "The detail of this work is confidential. This case study covers only the approach and figures that are public.",
    designSystem: "Kavach was one of the three or more products brought onto Pinaca's unified design system. Across them the system brought about 40% fewer UI inconsistencies and release cycles that were 20–25% faster.",
    prototyping: "Screens were reviewed through the shared critique and UX review framework, which cut rework by about 30% across products.",
    outcome: "A threat-monitoring product that shares one design language with the rest of Pinaca's portfolio.",
    images: [
      {
        url: kavachThumbnail,
        caption: "Mobile-first interface with plain-language medical information and progressive disclosure"
      },
      {
        url: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=1200&q=80",
        caption: "Bilingual appointment scheduling flow optimized for accessibility and health literacy"
      }
    ]
  }
];

// Get merged projects (static + CMS store edits + new projects - deleted projects)
export function getMergedProjects(cmsStore: CMSStore = {}): Project[] {
  const deletedProjects: string[] = cmsStore['cmsDeletedProjects'] ?? [];
  const savedEdits: Record<string, any> = cmsStore['cmsProjectsData'] ?? {};
  const newProjects: Project[] = cmsStore['cmsNewProjects'] ?? [];

  let mergedProjects = projects.map(project => {
    const edits = savedEdits[project.id];
    if (!edits) return project;
    const editedProject = { ...project, ...edits };
    if (!edits.thumbnail || edits.thumbnail === '') editedProject.thumbnail = project.thumbnail;
    if (!edits.logoOverlay || edits.logoOverlay === '') editedProject.logoOverlay = project.logoOverlay;
    if (!edits.logo || edits.logo === '') editedProject.logo = project.logo;
    if (CV_CHECKED.has(project.id)) {
      for (const k of ['description', 'role', 'year', 'context', 'research', 'designSystem', 'prototyping', 'outcome'] as const) {
        (editedProject as any)[k] = project[k];
      }
    }
    // Categories saved before the move to research areas fall back to the area in code.
    if (!isAreaCategory(editedProject.category)) editedProject.category = project.category;
    return editedProject;
  });

  mergedProjects = mergedProjects.filter(project => !deletedProjects.includes(project.id));

  const filteredNewProjects = newProjects.filter((p: Project) => !deletedProjects.includes(p.id));
  mergedProjects = [...mergedProjects, ...filteredNewProjects];

  return mergedProjects;
}

export function getProjectById(id: string, cmsStore: CMSStore = {}): Project | undefined {
  return getMergedProjects(cmsStore).find(p => p.id === id);
}

export function getProjectsByTag(tag: string): Project[] {
  return projects.filter(p => p.tags.includes(tag));
}

export function getAllTags(): string[] {
  const tags = new Set<string>();
  projects.forEach(p => p.tags.forEach(t => tags.add(t)));
  return Array.from(tags).sort().slice(0, 9);
}

export function getAllCategories(cmsStore: CMSStore = {}): string[] {
  const categories = new Set<string>();
  getMergedProjects(cmsStore).forEach(p => {
    if (Array.isArray(p.category)) {
      p.category.forEach(cat => { if (cat?.trim()) categories.add(cat); });
    } else if (typeof p.category === 'string' && p.category.trim()) {
      categories.add(p.category);
    }
  });
  const order = AREAS.map((a) => a.name);
  return Array.from(categories).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}

export function getAllSectors(cmsStore: CMSStore = {}): string[] {
  const sectors = new Set<string>();
  getMergedProjects(cmsStore).forEach(p => {
    if (Array.isArray(p.sector)) {
      p.sector.forEach(sec => { if (sec?.trim()) sectors.add(sec); });
    } else if (typeof p.sector === 'string' && p.sector.trim()) {
      sectors.add(p.sector);
    }
  });
  const order = ["UI-UX Design", "Product Design", "Communication", "Game Design", "Digital Illustration"];
  return Array.from(sectors).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}

export function getProjectsByCategory(category: string): Project[] {
  return projects.filter(p => p.category === category);
}

// Delete a project — updates three CMS keys, returns updated store slices
export async function deleteProject(
  projectId: string,
  cmsStore: CMSStore,
  setStore: (key: CMSKey, value: any) => Promise<void>
): Promise<void> {
  const deletedProjects: string[] = cmsStore['cmsDeletedProjects'] ?? [];
  const newProjects: Project[] = cmsStore['cmsNewProjects'] ?? [];
  const savedEdits: Record<string, any> = { ...(cmsStore['cmsProjectsData'] ?? {}) };

  const updates: Promise<void>[] = [];

  if (!deletedProjects.includes(projectId)) {
    updates.push(setStore('cmsDeletedProjects', [...deletedProjects, projectId]));
  }

  const filteredNew = newProjects.filter(p => p.id !== projectId);
  if (filteredNew.length !== newProjects.length) {
    updates.push(setStore('cmsNewProjects', filteredNew));
  }

  if (savedEdits[projectId]) {
    delete savedEdits[projectId];
    updates.push(setStore('cmsProjectsData', savedEdits));
  }

  await Promise.all(updates);
}
