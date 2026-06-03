import type { HTMLAttributes, ReactNode } from 'react';
import { Button } from '../Button/Button.js';
import { Typography } from '../Typography/Typography.js';

export interface DialogProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  title: string;
  description?: string;
  onClose?: () => void;
  confirmLabel?: string;
  dismissLabel?: string;
  onConfirm?: () => void;
  children?: ReactNode;
}

export function Dialog({
  open,
  title,
  description,
  onClose,
  confirmLabel = 'OK',
  dismissLabel = 'Cancel',
  onConfirm,
  children,
}: DialogProps) {
  if (!open) return null;

  return (
    <div
      role="presentation"
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'color-mix(in srgb, var(--m3-color-scrim) 32%, transparent)',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal
        aria-labelledby="m3-dialog-title"
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--m3-color-surface-container-high)',
          borderRadius: 'var(--m3-shape-extra-large)',
          padding: 24,
          maxWidth: 312,
          width: 'calc(100% - 48px)',
          boxShadow: 'var(--m3-elevation-3)',
        }}
      >
        <Typography id="m3-dialog-title" variant="headlineSmall" style={{ marginBottom: 16 }}>
          {title}
        </Typography>
        {description && (
          <Typography
            variant="bodyMedium"
            color="var(--m3-color-on-surface-variant)"
            style={{ marginBottom: 16 }}
          >
            {description}
          </Typography>
        )}
        {children}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
          {onClose && (
            <Button variant="text" onClick={onClose}>
              {dismissLabel}
            </Button>
          )}
          {onConfirm && (
            <Button variant="filled" onClick={onConfirm}>
              {confirmLabel}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
