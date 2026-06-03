import type { HTMLAttributes } from 'react';
import { Button } from '../Button/Button.js';
import { Typography } from '../Typography/Typography.js';

export interface SnackbarProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function Snackbar({
  open,
  message,
  actionLabel,
  onAction,
  style,
  ...rest
}: SnackbarProps) {
  if (!open) return null;

  return (
    <div
      role="status"
      style={{
        position: 'fixed',
        bottom: 16,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        minWidth: 288,
        maxWidth: 560,
        padding: '14px 16px',
        borderRadius: 'var(--m3-shape-extra-small)',
        backgroundColor: 'var(--m3-color-inverse-surface)',
        color: 'var(--m3-color-inverse-on-surface)',
        boxShadow: 'var(--m3-elevation-3)',
        zIndex: 1100,
        ...style,
      }}
      {...rest}
    >
      <Typography variant="bodyMedium" as="span" style={{ flex: 1, color: 'inherit' }}>
        {message}
      </Typography>
      {actionLabel && onAction && (
        <Button variant="text" size="small" onClick={onAction} style={{ color: 'var(--m3-color-inverse-primary)' }}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
