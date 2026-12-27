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
    alt: "The evidence vocabulary of Predict on a lit sheet: eight kinds of evidence, each in five levels of risk",
    grey: [1.12, 1.02],
  },
  immune: {
    image: "immune",
    alt: "The three overlapping fields at the centre of Immune, with one bright point where they meet",
    grey: [1.3, 1.08],
  },
  kavach: {
    image: "kavach",
    alt: "Translucent facets from the Kavach product vision, layered over a dark dotted field",
    grey: [1.3, 1.25],
  },
  manav: {
    image: "manav",
    alt: "A row of people inside a viewfinder, one of them marked in red, from the Manav problem statement",
    grey: [1.2, 0.98],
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
    alt: "Concept visualisation of the laterite cottage at Kuteeram, with a deep tiled verandah under trees",
    grey: [1.14, 1],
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
    alt: "Digital study of Sūrya on his chariot, cut in dark layers in front of a glowing panel",
    grey: [1.1, 1.08],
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
    alt: "The Rajmandala emblem, six circles crossing around a shared centre, drawn large",
    grey: [1.6, 0.78],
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

/** Drawings the homepage shows for two projects in place of their Work page pictures. */
export const HOME_THUMBNAILS: Record<string, Thumbnail> = {
  kuteeram: {
    image: "kuteeram-tower",
    alt: "Elevation of a water tower: a steel frame on a laterite base, with a sky deck above the tank",
    grey: [1.12, 1.12],
  },
  "svadharma-school-of-design": {
    image: "svadharma-architecture",
    alt: "Concentric diagram: four tracks, twelve clusters and thirty-eight disciplines in rings around a shared centre",
    grey: [1.15, 1.15],
  },
};
