// The three independent initiatives on the homepage. Each tile opens the
// initiative's own website in a new tab. Paste the full address between the
// quotes, such as 'https://example.org'. While an address is empty the tile is
// shown without its arrow and is not a link.
//
// Keep this file free of React: api/ uses it for the crawler version of the page.

export const DHARMIC_FUTURES_URL = 'https://claude.ai/artifact/WiuHNsuBbvaJsiBhobSTJH#play-5c08e0acca14';
export const SRUJANALAYA_URL = 'https://claude.ai/artifact/AqoDAL1ekLcfPGKCmuGthN#play-15dd8cd198dd';
export const SVADHARMA_DESIGN_PROGRAMME_URL = '';

export type InitiativeId = 'dharmic' | 'srujanalaya' | 'svadharma';

export const INDEPENDENT_INITIATIVES: { id: InitiativeId; title: string[]; line: string; url: string }[] = [
  {
    id: 'dharmic',
    title: ['Dharmic', 'Futures'],
    line: 'Towards a contemporary Bharatiya design philosophy.',
    url: DHARMIC_FUTURES_URL,
  },
  {
    id: 'srujanalaya',
    title: ['Srujanalaya'],
    line: 'A living house of arts, crafts and creative traditions.',
    url: SRUJANALAYA_URL,
  },
  {
    id: 'svadharma',
    title: ['Svadharma', 'Design Programme'],
    line: 'Reimagining the formation of designers.',
    url: SVADHARMA_DESIGN_PROGRAMME_URL,
  },
];
