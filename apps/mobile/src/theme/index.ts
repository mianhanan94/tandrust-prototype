// Tandrust brand tokens, taken from the HTML prototype (index.html :root variables).
export const C = {
  primary: '#D6335A',
  onPrimary: '#FFFFFF',
  accent: '#087A5A',
  bg: '#FFF5F6',
  card: '#FFFFFF',
  ink: '#2A1218',
  muted: '#6E4A52',
  line: '#F3DDE1',
  tint: '#FBE3E8',
  greenTagBg: '#DDF3EA',
  greenTagText: '#07694E',
  greyTagBg: '#EEEEEE',
  greyTagText: '#555555',
  /** dimmed background behind bottom sheets */
  scrim: '#00000077',
  /** rating stars */
  star: '#F5A400',
  starOff: '#C9A9B0',
} as const;

// Font family names registered in src/app/_layout.tsx.
export const F = {
  body: 'Nunito_400Regular',
  bodySemi: 'Nunito_600SemiBold',
  bodyBold: 'Nunito_700Bold',
  head: 'Poppins_600SemiBold',
  headMedium: 'Poppins_500Medium',
  headBold: 'Poppins_700Bold',
} as const;
