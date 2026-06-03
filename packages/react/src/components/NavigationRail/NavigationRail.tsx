import type { ReactNode } from 'react';
import type { NavigationDestination } from '../NavigationBar/NavigationBar.js';
import { Typography } from '../Typography/Typography.js';

export interface NavigationRailProps {
  destinations: NavigationDestination[];
  activeId: string;
  onChange: (id: string) => void;
  fab?: ReactNode;
  expanded?: boolean;
}

export function NavigationRail({
  destinations,
  activeId,
  onChange,
  fab,
  expanded = false,
}: NavigationRailProps) {
  const width = expanded ? 256 : 80;

  return (
    <nav
      aria-label="Navigation rail"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: expanded ? 'stretch' : 'center',
        width,
        minHeight: '100%',
        padding: '8px 0 16px',
        gap: 12,
        backgroundColor: 'var(--m3-color-surface-container)',
        borderRight: '1px solid var(--m3-color-outline-variant)',
      }}
    >
      {fab && <div style={{ padding: '8px 12px', display: 'flex', justifyContent: 'center' }}>{fab}</div>}
      {destinations.map((dest) => {
        const selected = dest.id === activeId;
        return (
          <button
            key={dest.id}
            type="button"
            aria-current={selected ? 'page' : undefined}
            onClick={() => onChange(dest.id)}
            style={{
              display: 'flex',
              flexDirection: expanded ? 'row' : 'column',
              alignItems: 'center',
              gap: expanded ? 12 : 4,
              padding: expanded ? '16px 24px' : '4px 0',
              margin: expanded ? '0 12px' : '0 4px',
              border: 'none',
              borderRadius: 'var(--m3-shape-full)',
              background: selected ? 'var(--m3-color-secondary-container)' : 'transparent',
              color: selected
                ? 'var(--m3-color-on-secondary-container)'
                : 'var(--m3-color-on-surface-variant)',
              cursor: 'pointer',
              width: expanded ? 'auto' : 56,
            }}
          >
            <span style={{ width: 24, height: 24, display: 'flex' }}>{dest.icon}</span>
            <Typography variant="labelMedium" as="span" style={{ color: 'inherit' }}>
              {dest.label}
            </Typography>
          </button>
        );
      })}
    </nav>
  );
}
