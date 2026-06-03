import type { ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export type TabsVariant = 'primary' | 'secondary';

export interface TabItem {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (id: string) => void;
  variant?: TabsVariant;
}

export function Tabs({ items, value, onChange, variant = 'primary' }: TabsProps) {
  return (
    <div
      role="tablist"
      style={{
        display: 'flex',
        gap: variant === 'secondary' ? 0 : 8,
        borderBottom: variant === 'primary' ? '1px solid var(--m3-color-surface-variant)' : 'none',
      }}
    >
      {items.map((tab) => {
        const selected = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={selected}
            disabled={tab.disabled}
            onClick={() => onChange(tab.id)}
            style={{
              display: 'inline-flex',
              flexDirection: variant === 'primary' && tab.icon ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 4,
              minHeight: variant === 'primary' ? 48 : 40,
              padding: variant === 'primary' ? '14px 16px' : '8px 16px',
              border: 'none',
              background: 'transparent',
              cursor: tab.disabled ? 'not-allowed' : 'pointer',
              opacity: tab.disabled ? 0.38 : 1,
              color: selected
                ? 'var(--m3-color-primary)'
                : 'var(--m3-color-on-surface-variant)',
              borderBottom:
                variant === 'primary' && selected
                  ? '3px solid var(--m3-color-primary)'
                  : variant === 'primary'
                    ? '3px solid transparent'
                    : undefined,
              borderRadius: variant === 'secondary' && selected ? 'var(--m3-shape-full)' : undefined,
              backgroundColor:
                variant === 'secondary' && selected
                  ? 'var(--m3-color-secondary-container)'
                  : 'transparent',
            }}
          >
            {tab.icon}
            <Typography variant="titleSmall" as="span" style={{ color: 'inherit' }}>
              {tab.label}
            </Typography>
          </button>
        );
      })}
    </div>
  );
}

export interface TabPanelProps {
  id: string;
  activeId: string;
  children: ReactNode;
}

export function TabPanel({ id, activeId, children }: TabPanelProps) {
  if (id !== activeId) return null;
  return (
    <div role="tabpanel" style={{ padding: '16px 0' }}>
      {children}
    </div>
  );
}
