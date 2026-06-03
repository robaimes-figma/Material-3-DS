import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import type { ButtonSize, ButtonShape, ButtonVariant } from '../Button/Button.js';
import { Button } from '../Button/Button.js';

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value'> {
  selected?: boolean;
  variant?: Exclude<ButtonVariant, 'text'>;
  size?: ButtonSize;
  shape?: ButtonShape;
  leadingIcon?: ReactNode;
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  function ToggleButton(
    { selected = false, variant = 'outlined', size, shape, leadingIcon, style, ...rest },
    ref,
  ) {
    const resolvedVariant: ButtonVariant = selected
      ? variant === 'elevated'
        ? 'elevated'
        : variant === 'tonal'
          ? 'tonal'
          : 'filled'
      : variant === 'filled'
        ? 'outlined'
        : variant;

    return (
      <Button
        ref={ref}
        variant={resolvedVariant}
        size={size}
        shape={shape}
        leadingIcon={leadingIcon}
        aria-pressed={selected}
        style={style}
        {...rest}
      />
    );
  },
);
