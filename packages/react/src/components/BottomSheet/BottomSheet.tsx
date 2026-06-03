import type { ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  showDragHandle?: boolean;
  children: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  showDragHandle = true,
  children,
}: BottomSheetProps) {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
      }}
    >
      <div
        role="presentation"
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'color-mix(in srgb, var(--m3-color-scrim) 32%, transparent)',
        }}
      />
      <div
        role="dialog"
        aria-modal
        style={{
          position: 'relative',
          backgroundColor: 'var(--m3-color-surface-container-low)',
          borderTopLeftRadius: 'var(--m3-shape-extra-large)',
          borderTopRightRadius: 'var(--m3-shape-extra-large)',
          padding: '8px 16px 24px',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: 'var(--m3-elevation-3)',
        }}
      >
        {showDragHandle && (
          <div
            aria-hidden
            style={{
              width: 32,
              height: 4,
              borderRadius: 2,
              backgroundColor: 'var(--m3-color-on-surface-variant)',
              margin: '8px auto 16px',
            }}
          />
        )}
        {title && (
          <Typography variant="titleLarge" style={{ marginBottom: 16 }}>
            {title}
          </Typography>
        )}
        {children}
      </div>
    </div>
  );
}
