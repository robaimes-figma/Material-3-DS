import {
  forwardRef,
  type ButtonHTMLAttributes,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { tokens } from '@material-3-ds/tokens';
import { Typography } from '../Typography/Typography.js';
import { mergeStyles } from '../../utils/styles.js';

export type ButtonVariant = 'filled' | 'tonal' | 'elevated' | 'outlined' | 'text';
export type ButtonSize = 'xSmall' | 'small' | 'medium' | 'large' | 'xLarge';
export type ButtonShape = 'round' | 'square';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

const sizeKey: Record<ButtonSize, keyof typeof tokens.components.button.sizes> = {
  xSmall: 'xSmall',
  small: 'small',
  medium: 'medium',
  large: 'large',
  xLarge: 'xLarge',
};

function getVariantStyles(variant: ButtonVariant, disabled: boolean): CSSProperties {
  if (disabled) {
    return {
      backgroundColor: 'color-mix(in srgb, var(--m3-color-on-surface) 12%, transparent)',
      color: 'color-mix(in srgb, var(--m3-color-on-surface) 38%, transparent)',
      border: 'none',
      boxShadow: 'none',
    };
  }

  switch (variant) {
    case 'filled':
      return {
        backgroundColor: 'var(--m3-color-primary)',
        color: 'var(--m3-color-on-primary)',
        border: 'none',
      };
    case 'tonal':
      return {
        backgroundColor: 'var(--m3-color-secondary-container)',
        color: 'var(--m3-color-on-secondary-container)',
        border: 'none',
      };
    case 'elevated':
      return {
        backgroundColor: 'var(--m3-color-surface-container-low)',
        color: 'var(--m3-color-primary)',
        border: 'none',
        boxShadow: 'var(--m3-elevation-1)',
      };
    case 'outlined':
      return {
        backgroundColor: 'transparent',
        color: 'var(--m3-color-primary)',
        border: '1px solid var(--m3-color-outline)',
      };
    case 'text':
      return {
        backgroundColor: 'transparent',
        color: 'var(--m3-color-primary)',
        border: 'none',
      };
    default:
      return {};
  }
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    size = 'medium',
    shape = 'round',
    leadingIcon,
    trailingIcon,
    disabled = false,
    children,
    className,
    style,
    ...rest
  },
  ref,
) {
  const metrics = tokens.components.button.sizes[sizeKey[size]];
  const borderRadius =
    shape === 'round'
      ? 'var(--m3-shape-full)'
      : size === 'xSmall' || size === 'small'
        ? 'var(--m3-shape-small)'
        : 'var(--m3-shape-large)';

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      className={className}
      style={mergeStyles(
        {
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: metrics.gap,
          minHeight: metrics.height,
          padding: `${metrics.paddingY}px ${metrics.paddingX}px`,
          borderRadius,
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: `background-color var(--m3-motion-duration-short) var(--m3-motion-easing-standard), box-shadow var(--m3-motion-duration-short) var(--m3-motion-easing-standard)`,
          font: 'inherit',
        },
        getVariantStyles(variant, disabled),
        style,
      )}
      {...rest}
    >
      {leadingIcon && (
        <span
          style={{
            display: 'inline-flex',
            width: metrics.iconSize,
            height: metrics.iconSize,
            flexShrink: 0,
          }}
        >
          {leadingIcon}
        </span>
      )}
      <Typography variant="labelLarge" as="span" style={{ color: 'inherit' }}>
        {children}
      </Typography>
      {trailingIcon && (
        <span
          style={{
            display: 'inline-flex',
            width: metrics.iconSize,
            height: metrics.iconSize,
            flexShrink: 0,
          }}
        >
          {trailingIcon}
        </span>
      )}
    </button>
  );
});
