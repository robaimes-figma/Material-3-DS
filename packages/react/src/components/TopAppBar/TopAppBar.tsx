import type { HTMLAttributes, ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface TopAppBarProps extends HTMLAttributes<HTMLElement> {
  title: string;
  leading?: ReactNode;
  trailing?: ReactNode;
}

export function TopAppBar({ title, leading, trailing, style, ...rest }: TopAppBarProps) {
  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        minHeight: 64,
        padding: '8px 4px 8px 4px',
        backgroundColor: 'var(--m3-color-surface)',
        color: 'var(--m3-color-on-surface)',
        ...style,
      }}
      {...rest}
    >
      {leading && <div style={{ width: 48, display: 'flex', justifyContent: 'center' }}>{leading}</div>}
      <Typography variant="titleLarge" style={{ flex: 1 }}>
        {title}
      </Typography>
      {trailing && (
        <div style={{ display: 'flex', alignItems: 'center' }}>{trailing}</div>
      )}
    </header>
  );
}
