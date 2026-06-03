import type { ReactNode } from 'react';
import { Button, type ButtonSize, type ButtonVariant } from '../Button/Button.js';
import { IconButton } from '../IconButton/IconButton.js';

export interface SplitButtonProps {
  label: string;
  onClick: () => void;
  onMenuClick: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  leadingIcon?: ReactNode;
  disabled?: boolean;
}

export function SplitButton({
  label,
  onClick,
  onMenuClick,
  variant = 'filled',
  size = 'medium',
  leadingIcon,
  disabled,
}: SplitButtonProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'stretch',
        borderRadius: 'var(--m3-shape-full)',
        overflow: 'hidden',
      }}
    >
      <Button
        variant={variant}
        size={size}
        shape="square"
        leadingIcon={leadingIcon}
        disabled={disabled}
        onClick={onClick}
        style={{ borderTopRightRadius: 0, borderBottomRightRadius: 0 }}
      >
        {label}
      </Button>
      <IconButton
        variant={variant === 'text' ? 'outlined' : variant}
        size={size}
        icon={<span aria-hidden>▾</span>}
        aria-label="More actions"
        disabled={disabled}
        onClick={onMenuClick}
        style={{
          borderTopLeftRadius: 0,
          borderBottomLeftRadius: 0,
          borderLeft: '1px solid color-mix(in srgb, var(--m3-color-outline) 50%, transparent)',
        }}
      />
    </div>
  );
}
