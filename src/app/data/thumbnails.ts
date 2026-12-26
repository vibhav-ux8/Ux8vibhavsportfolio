// How each project's thumbnail is composed: its picture, the grey it rests in,
// and where its animated symbol appears. The symbols are drawn in
// components/thumbnails/icons.tsx, under the same ids.
//
// Every picture exists in two crops in public/work/thumbs, 3:2 (<image>) and
// 4:5 (<image>-tall); the thumbnail takes the one nearer its frame. Icon places
// are measured on the picture, so they stay with it however the frame crops.

export type Shape = "wide" | "tall";

/** x and y in percent of the picture, size in percent of the frame's shorter side. */
type Place = [x: number, y: number, size: number];

export interface Thumbnail {
  image: string;
  alt: string;
  icon: Record<Shape, Place>;
  /** Colour of the symbol's lines: "light" on dark pictures, "dark" on pale ones. */
  ink: "light" | "dark";
  /** One colour from the picture itself, for the symbol's accent. */
  accent: string;
  /** Soft shade behind the symbol, where the picture is busy. */
  shade?: string;
  /** Contrast and brightness of the grey state. */
  grey?: [contrast: number, light: number];
  /** Where crops keep hold, in percent. The centre, unless set. */
  focus?: [x: number, y: number];
  /** How long the colour takes to arrive, in milliseconds. */
  reveal?: number;
  /** Printed under the picture: says so when an image is generated, conceptual or a study. */
  note?: string;
}

const DARK_SHADE = "rgb(8 7 6 / 0.78)";

export const THUMBNAILS: Record<string, Thumbnail> = {
  predict: {
    image: "predict",
    alt: "The evidence vocabulary of Predict on a lit sheet: eight kinds of evidence, each in five levels of risk",
    icon: { wide: [82, 24, 40], tall: [30, 17, 40] },
    ink: "light", accent: "#f7a35c", grey: [1.12, 1.02],
  },
  immune: {
    image: "immune",
    alt: "The three overlapping fields at the centre of Immune, with one bright point where they meet",
    icon: { wide: [87, 26, 34], tall: [22, 15, 32] },
    ink: "light", accent: "#6fe3f2", grey: [1.3, 1.08],
  },
  kavach: {
    image: "kavach",
    alt: "Translucent facets from the Kavach product vision, layered over a dark dotted field",
    icon: { wide: [80, 46, 50], tall: [24, 80, 38] },
    ink: "light", accent: "#aab4ff", grey: [1.3, 1.25],
  },
  manav: {
    image: "manav",
    alt: "A row of people inside a viewfinder, one of them marked in red, from the Manav problem statement",
    icon: { wide: [50, 21, 35], tall: [50, 26, 42] },
    ink: "dark", accent: "#c8332f", grey: [1.2, 0.98],
  },
  aranya: {
    image: "aranya",
    alt: "Generated image of a tiger walking towards the viewer through shafts of forest light",
    icon: { wide: [80, 26, 42], tall: [74, 20, 40] },
    ink: "light", accent: "#ffb45e", shade: DARK_SHADE, grey: [1.12, 1.04],
    note: "Generated image",
  },
  krishak: {
    image: "krishak",
    alt: "Generated image of farmers crossing paddy fields below a cloud-covered hill",
    icon: { wide: [50, 25, 44], tall: [30, 21, 42] },
    ink: "light", accent: "#c8f06a", shade: DARK_SHADE, grey: [1.22, 1.12],
    note: "Generated image",
  },
  kuteeram: {
    image: "kuteeram",
    alt: "Concept visualisation of the laterite cottage at Kuteeram, with a deep tiled verandah under trees",
    icon: { wide: [27, 27, 46], tall: [29, 20, 42] },
    ink: "light", accent: "#ff9a5c", shade: "rgb(20 10 5 / 0.86)", grey: [1.14, 1],
    note: "Concept visualisation",
  },
  "a-robotic-orthopaedic-centre": {
    image: "a-robotic-orthopaedic-centre",
    alt: "The centre’s identity as fields of teal, ink, paper and laterite, with one large letter",
    icon: { wide: [80, 31, 46], tall: [29, 76, 34] },
    ink: "light", accent: "#6fd3d0", grey: [1.15, 1],
  },
  "a-consultancy-rebuilt": {
    image: "a-consultancy-rebuilt",
    alt: "Eleven open circles joined by lines to four solid ones: eleven services becoming four practices",
    icon: { wide: [80, 50, 50], tall: [76, 50, 40] },
    ink: "light", accent: "#eab057", grey: [1.15, 1.1],
  },
  "parv-darshini": {
    image: "parv-darshini",
    alt: "The month of Chaitra drawn as a wheel, with moon phases and lunar days around its rim",
    icon: { wide: [58, 73, 50], tall: [52, 49, 46] },
    ink: "dark", accent: "#b3261e", shade: "rgb(255 253 235 / 0.97)", grey: [1.22, 0.92],
  },
  "the-vyasa-table": {
    image: "the-vyasa-table",
    alt: "Elevation of the Vyāsa Table’s crossed timber legs, with the half-lap joint outlined",
    icon: { wide: [80, 32, 48], tall: [50, 22, 36] },
    ink: "dark", accent: "#9a5b1c", grey: [1.14, 0.98],
  },
  kashi: {
    image: "kashi",
    alt: "Line drawing of the city of Kāśī at night: temples, lamps on the steps, the river and the moon",
    icon: { wide: [30, 26, 38], tall: [32, 21, 40] },
    ink: "light", accent: "#f3cf8a", grey: [1.2, 1.7],
  },
  "spiritual-light-arts": {
    image: "spiritual-light-arts",
    alt: "Digital study of Sūrya on his chariot, cut in dark layers in front of a glowing panel",
    icon: { wide: [87, 26, 36], tall: [50, 16, 30] },
    ink: "light", accent: "#ffc861", grey: [1.1, 1.08],
    note: "Digital study",
  },
  "bharat-fabric-atlas": {
    image: "bharat-fabric-atlas",
    alt: "Concept image of Lambani embroidery: mirrors, beads and cowrie shells on red cloth",
    icon: { wide: [79, 28, 42], tall: [74, 19, 38] },
    ink: "light", accent: "#ffb648", shade: "rgb(22 4 4 / 0.9)", grey: [1.14, 1.04],
    note: "Concept image",
  },
  srijanalaya: {
    image: "srijanalaya",
    alt: "The Viśvakarmā emblem: a lotus inside an arch, surrounded by the maker’s tools",
    icon: { wide: [85, 50, 40], tall: [21, 16, 32] },
    ink: "light", accent: "#f0c273", grey: [1.35, 1.1],
  },
  rajmandala: {
    image: "rajmandala",
    alt: "The Rajmandala emblem, six circles crossing around a shared centre, drawn large",
    icon: { wide: [86, 28, 36], tall: [24, 15, 32] },
    ink: "light", accent: "#f7e45c", shade: "rgb(30 28 32 / 0.6)", grey: [1.6, 0.78],
  },
  "dharmic-futures": {
    image: "dharmic-futures",
    alt: "Two hands drawn in fine lines shaping a vessel above a turning wheel of symbols",
    icon: { wide: [86, 26, 36], tall: [50, 17, 36] },
    ink: "light", accent: "#f0c063", grey: [1.15, 1.05],
  },
  "dharmic-design-pocketbook": {
    image: "dharmic-design-pocketbook",
    alt: "Line figures from the book’s sūtras set out in rows, one of them in amber",
    icon: { wide: [79, 21, 38], tall: [80, 18, 34] },
    ink: "light", accent: "#e8ab47", grey: [1.1, 1.08],
  },
  "ideas-power-and-policy": {
    image: "ideas-power-and-policy",
    alt: "Four circles joined in a line, each larger and quieter than the last: an idea becoming daily life",
    icon: { wide: [25, 31, 48], tall: [25, 27, 42] },
    ink: "light", accent: "#efb454", grey: [1.15, 1.12],
  },
  "svadharma-school-of-design": {
    image: "svadharma-school-of-design",
    alt: "Generated image of a stone colonnade, with sunlight falling between the pillars",
    icon: { wide: [16, 40, 42], tall: [50, 18, 40] },
    ink: "light", accent: "#f0a860", shade: DARK_SHADE, grey: [1.14, 1.12],
    note: "Concept image",
  },
};

/** Drawings the homepage shows for two projects in place of their Work page pictures. */
export const HOME_THUMBNAILS: Record<string, Thumbnail> = {
  kuteeram: {
    image: "kuteeram-tower",
    alt: "Elevation of a water tower: a steel frame on a laterite base, with a sky deck above the tank",
    icon: { wide: [76, 40, 48], tall: [78, 26, 34] },
    ink: "light", accent: "#f5a92e", grey: [1.12, 1.12],
  },
  "svadharma-school-of-design": {
    image: "svadharma-architecture",
    alt: "Concentric diagram: four tracks, twelve clusters and thirty-eight disciplines in rings around a shared centre",
    icon: { wide: [50, 50, 30], tall: [50, 50, 27] },
    ink: "light", accent: "#eab767", grey: [1.15, 1.15],
  },
};
