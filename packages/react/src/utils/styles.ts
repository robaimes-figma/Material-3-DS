import type { CSSProperties } from 'react';
import { tokens, type TypographyRole } from '@material-3-ds/tokens';

export function typographyStyle(role: TypographyRole): CSSProperties {
  const t = tokens.typography[role];
  return {
    fontFamily: 'var(--m3-font-plain)',
    fontSize: t.size,
    lineHeight: `${t.lineHeight}px`,
    letterSpacing: `${t.tracking}px`,
    fontWeight: t.weight,
    margin: 0,
  };
}

export function stateLayerOpacity(state: 'hover' | 'focus' | 'pressed'): number {
  switch (state) {
    case 'hover':
      return 0.08;
    case 'focus':
      return 0.12;
    case 'pressed':
      return 0.12;
    default:
      return 0;
  }
}

export function mergeStyles(
  ...styles: Array<CSSProperties | undefined>
): CSSProperties {
  return Object.assign({}, ...styles.filter(Boolean));
}
