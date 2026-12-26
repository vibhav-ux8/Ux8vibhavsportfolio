// Case study covers made with an AI image tool. The case study page labels them
// "Generated image". They are matched by file name, not by project, so the label
// goes away when a cover is replaced with another picture.
const GENERATED_COVERS = [
  "1778508506275-vr422d.png", // predict
  "1778508908811-y8bwq7.png", // immune
  "1778516535740-sebn76.png", // kavach
  "1778516866156-ooof5e.png", // manav
  "1778517231318-v4cka.png", // rajmandala
  "1778517637747-uzs9nm.png", // aranya
  "1778518207320-h9ybvp.png", // krishak
];

export const isGeneratedCover = (url?: string) =>
  !!url && GENERATED_COVERS.some((file) => url.includes(file));
