import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { ButtonSize, ButtonVariant } from '../Button/Button.js';
import { mergeStyles } from '../../utils/styles.js';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant | 'standard';
  size?: ButtonSize;
  icon: ReactNode;
  selected?: boolean;
  'aria-label': string;
}

const iconSizes: Record<ButtonSize, number> = {
  xSmall: 32,
  small: 40,
  medium: 48,
  large: 56,
  xLarge: 96,
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    { variant = 'standard', size = 'medium', icon, selected, disabled, style, ...rest },
    ref,
  ) {
    const dimension = iconSizes[size];
    const toggled = selected && variant === 'standard';

    return (
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        aria-pressed={selected}
        style={mergeStyles(
          {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: dimension,
            height: dimension,
            borderRadius: 'var(--m3-shape-full)',
            border: variant === 'outlined' ? '1px solid var(--m3-color-outline)' : 'none',
            backgroundColor: toggled
              ? 'var(--m3-color-secondary-container)'
              : variant === 'filled'
                ? 'var(--m3-color-primary)'
                : variant === 'tonal'
                  ? 'var(--m3-color-secondary-container)'
                  : variant === 'elevated'
                    ? 'var(--m3-color-surface-container-low)'
                    : 'transparent',
            color: toggled
              ? 'var(--m3-color-on-secondary-container)'
              : variant === 'filled'
                ? 'var(--m3-color-on-primary)'
                : variant === 'tonal'
                  ? 'var(--m3-color-on-secondary-container)'
                  : 'var(--m3-color-on-surface-variant)',
            boxShadow: variant === 'elevated' ? 'var(--m3-elevation-1)' : 'none',
            cursor: disabled ? 'not-allowed' : 'pointer',
            padding: 0,
          },
          style,
        )}
        {...rest}
      >
        {icon}
      </button>
    );
  },
);
