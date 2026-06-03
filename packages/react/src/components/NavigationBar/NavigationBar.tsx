import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface NavigationDestination {
  id: string;
  label: string;
  icon: ReactNode;
}

export interface NavigationBarProps {
  destinations: NavigationDestination[];
  activeId: string;
  onChange: (id: string) => void;
}

export function NavigationBar({ destinations, activeId, onChange }: NavigationBarProps) {
  return (
    <nav
      aria-label="Main navigation"
      style={{
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'stretch',
        minHeight: 80,
        padding: '12px 0 24px',
        backgroundColor: 'var(--m3-color-surface-container)',
        borderTop: '1px solid var(--m3-color-outline-variant)',
      }}
    >
      {destinations.map((dest) => {
        const selected = dest.id === activeId;
        return (
          <NavItem
            key={dest.id}
            selected={selected}
            icon={dest.icon}
            label={dest.label}
            onClick={() => onChange(dest.id)}
          />
        );
      })}
    </nav>
  );
}

function NavItem({
  selected,
  icon,
  label,
  ...rest
}: {
  selected: boolean;
  icon: ReactNode;
  label: string;
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-current={selected ? 'page' : undefined}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 4,
        flex: 1,
        border: 'none',
        background: selected
          ? 'var(--m3-color-secondary-container)'
          : 'transparent',
        borderRadius: 'var(--m3-shape-full)',
        padding: '4px 0',
        margin: '0 4px',
        cursor: 'pointer',
        color: selected
          ? 'var(--m3-color-on-secondary-container)'
          : 'var(--m3-color-on-surface-variant)',
        minWidth: 64,
      }}
      {...rest}
    >
      <span style={{ width: 24, height: 24, display: 'flex' }}>{icon}</span>
      <Typography variant="labelMedium" as="span" style={{ color: 'inherit' }}>
        {label}
      </Typography>
    </button>
  );
}
