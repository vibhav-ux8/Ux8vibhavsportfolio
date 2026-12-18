// Research areas and their colours, matching the essay illustrations
// (line work on cream, one pastel per area).
export interface Area {
  key: string;
  name: string;
  pastel: string;
  deep: string;
}

export const AREAS: Area[] = [
  { key: "teal", name: "Public & national systems", pastel: "rgb(176,226,218)", deep: "rgb(38,120,112)" },
  { key: "violet", name: "AI & technology", pastel: "rgb(217,206,245)", deep: "rgb(102,80,170)" },
  { key: "sky", name: "Teaching", pastel: "rgb(196,225,246)", deep: "rgb(44,108,160)" },
  { key: "saffron", name: "Indic frameworks", pastel: "rgb(251,221,170)", deep: "rgb(176,110,30)" },
  { key: "lime", name: "Land, place & making", pastel: "rgb(218,236,184)", deep: "rgb(88,124,40)" },
  { key: "coral", name: "Play", pastel: "rgb(248,200,206)", deep: "rgb(178,70,88)" },
];

export const CREAM = "rgb(250,247,240)";
export const INK = "rgb(52,54,72)";

export function areaByKey(key?: string): Area | undefined {
  return AREAS.find((a) => a.key === key);
}

export function areaByName(name?: string): Area | undefined {
  return AREAS.find((a) => a.name === name);
}
