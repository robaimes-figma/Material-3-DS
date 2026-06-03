import type { ReactNode } from 'react';
import type { NavigationDestination } from '../NavigationBar/NavigationBar.js';
import { Typography } from '../Typography/Typography.js';

export interface NavigationDrawerProps {
  open: boolean;
  onClose?: () => void;
  modal?: boolean;
  headline?: string;
  destinations: NavigationDestination[];
  activeId: string;
  onChange: (id: string) => void;
  header?: ReactNode;
  footer?: ReactNode;
}

export function NavigationDrawer({
  open,
  onClose,
  modal = true,
  headline,
  destinations,
  activeId,
  onChange,
  header,
  footer,
}: NavigationDrawerProps) {
  if (!open && modal) return null;

  const drawer = (
    <aside
      style={{
        width: 360,
        maxWidth: '85vw',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--m3-color-surface-container-low)',
        boxShadow: modal ? 'var(--m3-elevation-1)' : 'none',
      }}
    >
      {(headline || header) && (
        <div style={{ padding: '24px 24px 12px' }}>
          {header}
          {headline && <Typography variant="titleLarge">{headline}</Typography>}
        </div>
      )}
      <nav style={{ flex: 1, overflow: 'auto', padding: '12px 12px' }}>
        {destinations.map((dest) => {
          const selected = dest.id === activeId;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => onChange(dest.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                width: '100%',
                minHeight: 56,
                padding: '0 24px',
                marginBottom: 4,
                border: 'none',
                borderRadius: 'var(--m3-shape-full)',
                background: selected ? 'var(--m3-color-secondary-container)' : 'transparent',
                color: selected
                  ? 'var(--m3-color-on-secondary-container)'
                  : 'var(--m3-color-on-surface-variant)',
                cursor: 'pointer',
                textAlign: 'left',
              }}
            >
              <span style={{ width: 24, display: 'flex' }}>{dest.icon}</span>
              <Typography variant="labelLarge" as="span" style={{ color: 'inherit' }}>
                {dest.label}
              </Typography>
            </button>
          );
        })}
      </nav>
      {footer && <div style={{ padding: 16 }}>{footer}</div>}
    </aside>
  );

  if (!modal) return drawer;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        zIndex: 1000,
      }}
    >
      <div
        role="presentation"
        onClick={onClose}
        style={{
          flex: 1,
          backgroundColor: 'color-mix(in srgb, var(--m3-color-scrim) 32%, transparent)',
        }}
      />
      {drawer}
    </div>
  );
}
