import type { ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { Typography } from '../Typography/Typography.js';

export interface BannerProps {
  text: string;
  leadingIcon?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
}

export function Banner({ text, leadingIcon, actionLabel, onAction, onDismiss }: BannerProps) {
  return (
    <div
      role="status"
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 16,
        padding: '12px 16px',
        backgroundColor: 'var(--m3-color-surface-container-high)',
        color: 'var(--m3-color-on-surface)',
        borderRadius: 'var(--m3-shape-extra-small)',
      }}
    >
      {leadingIcon}
      <Typography variant="bodyMedium" as="p" style={{ flex: 1, margin: 0 }}>
        {text}
      </Typography>
      {actionLabel && onAction && (
        <Button variant="text" size="small" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
      {onDismiss && (
        <button
          type="button"
          aria-label="Dismiss"
          onClick={onDismiss}
          style={{
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--m3-color-on-surface-variant)',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}
