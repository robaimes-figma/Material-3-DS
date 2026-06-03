import type { ReactNode } from 'react';

export function MatrixGrid({
  columns = 3,
  children,
}: {
  columns?: number;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
        gap: 16,
        alignItems: 'start',
      }}
    >
      {children}
    </div>
  );
}

export function MatrixCell({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, minWidth: 0 }}>
      <span
        style={{
          fontSize: 11,
          fontWeight: 500,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
          color: 'var(--m3-color-on-surface-variant)',
        }}
      >
        {label}
      </span>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
        {children}
      </div>
    </div>
  );
}

export function Row({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
      {children}
    </div>
  );
}

/** Placeholder icon for stories */
export function StoryIcon({ children = '★' }: { children?: string }) {
  return (
    <span aria-hidden style={{ fontSize: 20, lineHeight: 1 }}>
      {children}
    </span>
  );
}
