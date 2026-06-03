import type { ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface SegmentedOption {
  id: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SegmentedButtonProps {
  options: SegmentedOption[];
  value: string | string[];
  onChange: (value: string | string[]) => void;
  multiSelect?: boolean;
  connected?: boolean;
}

export function SegmentedButton({
  options,
  value,
  onChange,
  multiSelect = false,
  connected = true,
}: SegmentedButtonProps) {
  const selectedSet = new Set(Array.isArray(value) ? value : [value]);

  const select = (id: string) => {
    if (multiSelect) {
      const next = new Set(selectedSet);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      onChange([...next]);
    } else {
      onChange(id);
    }
  };

  return (
    <div
      role={multiSelect ? 'group' : 'tablist'}
      style={{
        display: 'inline-flex',
        borderRadius: connected ? 'var(--m3-shape-full)' : undefined,
        border: connected ? '1px solid var(--m3-color-outline)' : 'none',
        overflow: 'hidden',
        gap: connected ? 0 : 8,
      }}
    >
      {options.map((opt, index) => {
        const selected = selectedSet.has(opt.id);
        return (
          <button
            key={opt.id}
            type="button"
            role={multiSelect ? 'checkbox' : 'tab'}
            aria-selected={selected}
            disabled={opt.disabled}
            onClick={() => select(opt.id)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              minHeight: 40,
              padding: '10px 16px',
              border: connected ? 'none' : '1px solid var(--m3-color-outline)',
              borderRadius: connected ? 0 : 'var(--m3-shape-full)',
              borderRight: connected && index < options.length - 1
                ? '1px solid var(--m3-color-outline)'
                : undefined,
              backgroundColor: selected
                ? 'var(--m3-color-secondary-container)'
                : 'transparent',
              color: selected
                ? 'var(--m3-color-on-secondary-container)'
                : 'var(--m3-color-on-surface)',
              cursor: opt.disabled ? 'not-allowed' : 'pointer',
              opacity: opt.disabled ? 0.38 : 1,
            }}
          >
            {opt.icon}
            <Typography variant="labelLarge" as="span" style={{ color: 'inherit' }}>
              {opt.label}
            </Typography>
          </button>
        );
      })}
    </div>
  );
}
