import { useState, type ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface TooltipProps {
  label: string;
  children: ReactNode;
  placement?: 'top' | 'bottom';
}

export function Tooltip({ label, children, placement = 'bottom' }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex' }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          style={{
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            ...(placement === 'top' ? { bottom: '100%', marginBottom: 8 } : { top: '100%', marginTop: 8 }),
            padding: '4px 8px',
            borderRadius: 'var(--m3-shape-extra-small)',
            backgroundColor: 'var(--m3-color-inverse-surface)',
            color: 'var(--m3-color-inverse-on-surface)',
            whiteSpace: 'nowrap',
            zIndex: 1300,
            pointerEvents: 'none',
          }}
        >
          <Typography variant="labelSmall" as="span" style={{ color: 'inherit' }}>
            {label}
          </Typography>
        </span>
      )}
    </span>
  );
}
