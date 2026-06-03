import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export type ChipVariant = 'assist' | 'filter' | 'input' | 'suggestion';

export interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ChipVariant;
  selected?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export function Chip({
  variant = 'assist',
  selected = false,
  leadingIcon,
  trailingIcon,
  children,
  disabled,
  style,
  ...rest
}: ChipProps) {
  const isFilter = variant === 'filter';
  const showCheck = isFilter && selected;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={isFilter ? selected : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        minHeight: 32,
        padding: '6px 16px',
        borderRadius: 'var(--m3-shape-small)',
        border:
          variant === 'input'
            ? '1px solid var(--m3-color-outline)'
            : '1px solid var(--m3-color-outline)',
        backgroundColor: selected
          ? 'var(--m3-color-secondary-container)'
          : 'transparent',
        color: selected
          ? 'var(--m3-color-on-secondary-container)'
          : 'var(--m3-color-on-surface-variant)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        ...style,
      }}
      {...rest}
    >
      {showCheck && <span aria-hidden>✓</span>}
      {leadingIcon}
      <Typography variant="labelLarge" as="span" style={{ color: 'inherit' }}>
        {children}
      </Typography>
      {trailingIcon}
    </button>
  );
}
