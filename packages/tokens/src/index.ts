import rawTokens from './tokens.json' with { type: 'json' };

export type ColorScheme = typeof rawTokens.colorSchemes.light;
export type TypographyScale = typeof rawTokens.typography;
export type ShapeTokens = typeof rawTokens.shape;

export const tokens = rawTokens;

export const lightScheme = rawTokens.colorSchemes.light;
export const darkScheme = rawTokens.colorSchemes.dark;

export type ColorSchemeKey = keyof ColorScheme;

export function getScheme(mode: 'light' | 'dark'): ColorScheme {
  return mode === 'dark' ? darkScheme : lightScheme;
}

export type TypographyRole = keyof TypographyScale;

export interface TypographyStyle {
  size: number;
  lineHeight: number;
  tracking: number;
  weight: number;
}

export function getTypography(role: TypographyRole): TypographyStyle {
  return rawTokens.typography[role];
}
