import type { ReactNode } from 'react';

export type ToolbarVariant = 'docked' | 'floating';

export interface ToolbarProps {
  variant?: ToolbarVariant;
  vibrant?: boolean;
  children: ReactNode;
}

export function Toolbar({ variant = 'docked', vibrant = false, children }: ToolbarProps) {
  return (
    <div
      role="toolbar"
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        minHeight: 64,
        padding: '8px 16px',
        backgroundColor: vibrant
          ? 'var(--m3-color-primary-container)'
          : 'var(--m3-color-surface-container)',
        color: vibrant ? 'var(--m3-color-on-primary-container)' : 'var(--m3-color-on-surface)',
        borderRadius: variant === 'floating' ? 'var(--m3-shape-extra-large)' : 0,
        boxShadow: variant === 'floating' ? 'var(--m3-elevation-3)' : 'none',
        ...(variant === 'floating'
          ? { position: 'fixed', bottom: 16, left: 16, right: 16, zIndex: 900 }
          : {}),
      }}
    >
      {children}
    </div>
  );
}
