// PadmaPure — "Broadsheet" house style: paper ground, Source Serif 4, green ink
// with gold as the rare second spot. Ported 1:1 from the design canvas (option 1g,
// "Paper & green ink — the house default").

export const colors = {
  paper: '#f3f2f2',
  canvasBg: '#e6e4e1',
  ink: '#201e1d',
  inkSoft: '#444141',
  green: '#2e7d32',
  greenDark: '#1f5c24',
  greenTint: '#e8f1e8',
  greenTintBorder: '#cfe0cf',
  gold: '#c8952b',
  muted: '#7d7979',
  faint: '#9b9797',
  hairline: '#d7d3d3',
  hairlineSoft: '#e2dedb',
  fieldBg: '#f8f4f4',
  placeholderA: '#e7e4e0',
  placeholderB: '#dedad5',
} as const;

export const fonts = {
  serif: 'SourceSerif4_400Regular',
  serifItalic: 'SourceSerif4_400Regular_Italic',
  serifMedium: 'SourceSerif4_600SemiBold',
  serifBold: 'SourceSerif4_700Bold',
} as const;

export const fontFallback = {
  serif: 'Georgia',
  serifItalic: 'Georgia',
  serifMedium: 'Georgia',
  serifBold: 'Georgia',
} as const;

export const radii = {
  sharp: 2,
} as const;
