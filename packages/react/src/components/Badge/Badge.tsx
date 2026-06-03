import type { HTMLAttributes, ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  count?: number;
  label?: string;
  children?: ReactNode;
}

export function Badge({ count, label, children, style, ...rest }: BadgeProps) {
  const display = label ?? (count !== undefined && count > 99 ? '99+' : String(count ?? ''));

  if (!children) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 16,
          height: 16,
          padding: '0 4px',
          borderRadius: 'var(--m3-shape-full)',
          backgroundColor: 'var(--m3-color-error)',
          color: 'var(--m3-color-on-error)',
          ...style,
        }}
        {...rest}
      >
        <Typography variant="labelSmall" as="span" style={{ color: 'inherit' }}>
          {display}
        </Typography>
      </span>
    );
  }

  return (
    <span style={{ position: 'relative', display: 'inline-flex' }}>
      {children}
      <span
        style={{
          position: 'absolute',
          top: -4,
          right: -4,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          minWidth: 16,
          height: 16,
          padding: '0 4px',
          borderRadius: 'var(--m3-shape-full)',
          backgroundColor: 'var(--m3-color-error)',
          color: 'var(--m3-color-on-error)',
          ...style,
        }}
        {...rest}
      >
        <Typography variant="labelSmall" as="span" style={{ color: 'inherit', fontSize: 10 }}>
          {display}
        </Typography>
      </span>
    </span>
  );
}
