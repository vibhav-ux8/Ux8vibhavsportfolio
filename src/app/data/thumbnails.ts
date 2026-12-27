// How each project's thumbnail is composed: its picture and the grey it rests in.
//
// Every picture exists in two crops in public/work/thumbs, 3:2 (<image>) and
// 4:5 (<image>-tall); the thumbnail takes the one nearer its frame.

export type Shape = "wide" | "tall";

export interface Thumbnail {
  image: string;
  alt: string;
  /** Contrast and brightness of the grey state. */
  grey?: [contrast: number, light: number];
  /** Where crops keep hold, in percent. The centre, unless set. */
  focus?: [x: number, y: number];
  /** How long the colour takes to arrive, in milliseconds. */
  reveal?: number;
  /** Printed under the picture: says so when an image is generated, conceptual or a study. */
  note?: string;
}

export const THUMBNAILS: Record<string, Thumbnail> = {
  predict: {
    image: "predict",
    alt: "Generated image of two police officers studying a wall of screens, one pointing at the evidence",
    grey: [1.14, 1.18],
    note: "Generated image",
  },
  immune: {
    image: "immune",
    alt: "Generated image of a team of analysts around a laptop, in a room lined with live data",
    grey: [1.12, 1.16],
    note: "Generated image",
  },
  kavach: {
    image: "kavach",
    alt: "Generated image of three analysts watching for threats in a security operations room",
    grey: [1.08, 1.08],
    note: "Generated image",
  },
  manav: {
    image: "manav",
    alt: "Generated image of people walking between glass office towers and trees",
    grey: [1.12, 1.04],
    note: "Generated image",
  },
  aranya: {
    image: "aranya",
    alt: "Generated image of a tiger walking towards the viewer through shafts of forest light",
    grey: [1.12, 1.04],
    note: "Generated image",
  },
  krishak: {
    image: "krishak",
    alt: "Generated image of farmers crossing paddy fields below a cloud-covered hill",
    grey: [1.22, 1.12],
    note: "Generated image",
  },
  kuteeram: {
    image: "kuteeram",
    alt: "Concept visualisation of the hamlet and its fields at sunset, with tiled houses among trees",
    grey: [1.14, 1.06],
    note: "Concept visualisation",
  },
  "a-robotic-orthopaedic-centre": {
    image: "a-robotic-orthopaedic-centre",
    alt: "The centre’s identity as fields of teal, ink, paper and laterite, with one large letter",
    grey: [1.15, 1],
  },
  "a-consultancy-rebuilt": {
    image: "a-consultancy-rebuilt",
    alt: "Eleven open circles joined by lines to four solid ones: eleven services becoming four practices",
    grey: [1.15, 1.1],
  },
  "parv-darshini": {
    image: "parv-darshini",
    alt: "The month of Chaitra drawn as a wheel, with moon phases and lunar days around its rim",
    grey: [1.22, 0.92],
  },
  "the-vyasa-table": {
    image: "the-vyasa-table",
    alt: "Elevation of the Vyāsa Table’s crossed timber legs, with the half-lap joint outlined",
    grey: [1.14, 0.98],
  },
  kashi: {
    image: "kashi",
    alt: "Line drawing of the city of Kāśī at night: temples, lamps on the steps, the river and the moon",
    grey: [1.2, 1.7],
  },
  "spiritual-light-arts": {
    image: "spiritual-light-arts",
    alt: "Digital study of a pierced, backlit disc glowing in a dark room",
    grey: [1.12, 1.15],
    note: "Digital study",
  },
  "bharat-fabric-atlas": {
    image: "bharat-fabric-atlas",
    alt: "Concept image of Lambani embroidery: mirrors, beads and cowrie shells on red cloth",
    grey: [1.14, 1.04],
    note: "Concept image",
  },
  srijanalaya: {
    image: "srijanalaya",
    alt: "The Viśvakarmā emblem: a lotus inside an arch, surrounded by the maker’s tools",
    grey: [1.35, 1.1],
  },
  rajmandala: {
    image: "rajmandala",
    alt: "Generated image of five people leaning over a glowing map table",
    grey: [1.12, 1.2],
    note: "Generated image",
  },
  "dharmic-futures": {
    image: "dharmic-futures",
    alt: "Two hands drawn in fine lines shaping a vessel above a turning wheel of symbols",
    grey: [1.15, 1.05],
  },
  "dharmic-design-pocketbook": {
    image: "dharmic-design-pocketbook",
    alt: "Line figures from the book’s sūtras set out in rows, one of them in amber",
    grey: [1.1, 1.08],
  },
  "ideas-power-and-policy": {
    image: "ideas-power-and-policy",
    alt: "Four circles joined in a line, each larger and quieter than the last: an idea becoming daily life",
    grey: [1.15, 1.12],
  },
  "svadharma-school-of-design": {
    image: "svadharma-school-of-design",
    alt: "Generated image of a stone colonnade, with sunlight falling between the pillars",
    grey: [1.14, 1.12],
    note: "Concept image",
  },
};
