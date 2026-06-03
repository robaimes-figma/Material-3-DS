import type { ReactNode } from 'react';

export interface ButtonGroupProps {
  connected?: boolean;
  children: ReactNode;
}

/** Groups adjacent buttons (Standard button group in Figma). */
export function ButtonGroup({ connected = true, children }: ButtonGroupProps) {
  return (
    <div
      style={{
        display: 'inline-flex',
        gap: connected ? 0 : 8,
        borderRadius: connected ? 'var(--m3-shape-full)' : undefined,
        overflow: connected ? 'hidden' : undefined,
      }}
    >
      {children}
    </div>
  );
}
