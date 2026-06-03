import type { ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  modal?: boolean;
  side?: 'left' | 'right';
  children: ReactNode;
}

export function SideSheet({
  open,
  onClose,
  title,
  modal = true,
  side = 'right',
  children,
}: SideSheetProps) {
  if (!open) return null;

  const sheet = (
    <aside
      role="dialog"
      aria-modal={modal}
      style={{
        width: 400,
        maxWidth: '90vw',
        height: '100%',
        backgroundColor: 'var(--m3-color-surface-container-high)',
        boxShadow: 'var(--m3-elevation-3)',
        display: 'flex',
        flexDirection: 'column',
        padding: 24,
        overflow: 'auto',
      }}
    >
      {title && (
        <Typography variant="titleLarge" style={{ marginBottom: 16 }}>
          {title}
        </Typography>
      )}
      {children}
    </aside>
  );

  if (!modal) return sheet;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1100,
        display: 'flex',
        justifyContent: side === 'right' ? 'flex-end' : 'flex-start',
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
      <div style={{ position: 'relative', height: '100%' }}>{sheet}</div>
    </div>
  );
}
