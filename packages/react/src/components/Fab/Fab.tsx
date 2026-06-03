import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export type FabSize = 'small' | 'medium' | 'large';
export type FabVariant = 'primary' | 'secondary' | 'tertiary' | 'surface';

export interface FabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: FabVariant;
  size?: FabSize;
  extended?: boolean;
  icon: ReactNode;
}

const fabDimensions: Record<FabSize, number> = {
  small: 40,
  medium: 56,
  large: 96,
};

function fabColors(variant: FabVariant) {
  switch (variant) {
    case 'secondary':
      return {
        bg: 'var(--m3-color-secondary-container)',
        fg: 'var(--m3-color-on-secondary-container)',
      };
    case 'tertiary':
      return {
        bg: 'var(--m3-color-tertiary-container)',
        fg: 'var(--m3-color-on-tertiary-container)',
      };
    case 'surface':
      return {
        bg: 'var(--m3-color-surface-container-high)',
        fg: 'var(--m3-color-primary)',
      };
  }
  return { bg: 'var(--m3-color-primary-container)', fg: 'var(--m3-color-on-primary-container)' };
}

export const Fab = forwardRef<HTMLButtonElement, FabProps>(function Fab(
  {
    variant = 'primary',
    size = 'medium',
    extended = false,
    icon,
    children,
    style,
    ...rest
  },
  ref,
) {
  const dim = fabDimensions[size];
  const colors = fabColors(variant);

  return (
    <button
      ref={ref}
      type="button"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: extended ? 12 : 0,
        minWidth: extended ? undefined : dim,
        height: dim,
        padding: extended ? '0 16px' : 0,
        borderRadius: extended ? 'var(--m3-shape-large)' : 'var(--m3-shape-large)',
        border: 'none',
        backgroundColor: colors.bg,
        color: colors.fg,
        boxShadow: 'var(--m3-elevation-3)',
        cursor: 'pointer',
        ...style,
      }}
      {...rest}
    >
      {icon}
      {extended && children && (
        <Typography variant="labelLarge" as="span" style={{ color: 'inherit' }}>
          {children}
        </Typography>
      )}
    </button>
  );
});
