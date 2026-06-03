import type { ReactNode } from 'react';
import { Fab } from '../Fab/Fab.js';
import { Typography } from '../Typography/Typography.js';

export interface FabMenuAction {
  id: string;
  label: string;
  icon: ReactNode;
  onClick: () => void;
}

export interface FabMenuProps {
  open: boolean;
  onToggle: () => void;
  icon: ReactNode;
  actions: FabMenuAction[];
}

export function FabMenu({ open, onToggle, icon, actions }: FabMenuProps) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
      {open &&
        actions.map((action) => (
          <button
            key={action.id}
            type="button"
            onClick={() => {
              action.onClick();
              onToggle();
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 16px 8px 8px',
              border: 'none',
              borderRadius: 'var(--m3-shape-large)',
              backgroundColor: 'var(--m3-color-surface-container-high)',
              boxShadow: 'var(--m3-elevation-2)',
              cursor: 'pointer',
              color: 'var(--m3-color-on-surface)',
            }}
          >
            <span
              style={{
                width: 40,
                height: 40,
                borderRadius: 'var(--m3-shape-large)',
                backgroundColor: 'var(--m3-color-secondary-container)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {action.icon}
            </span>
            <Typography variant="labelLarge">{action.label}</Typography>
          </button>
        ))}
      <Fab icon={icon} onClick={onToggle} aria-expanded={open} aria-label="Open menu" />
    </div>
  );
}
