import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export type CardVariant = 'elevated' | 'filled' | 'outlined';
export type CardLayout = 'vertical' | 'horizontal';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  layout?: CardLayout;
  headline?: string;
  subhead?: string;
  media?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
}

function cardSurface(variant: CardVariant): CSSProperties {
  switch (variant) {
    case 'filled':
      return {
        backgroundColor: 'var(--m3-color-surface-container-highest)',
        boxShadow: 'none',
        border: 'none',
      };
    case 'outlined':
      return {
        backgroundColor: 'var(--m3-color-surface)',
        boxShadow: 'none',
        border: '1px solid var(--m3-color-outline-variant)',
      };
    case 'elevated':
    default:
      return {
        backgroundColor: 'var(--m3-color-surface-container-low)',
        boxShadow: 'var(--m3-elevation-1)',
        border: 'none',
      };
  }
}

export function Card({
  variant = 'elevated',
  layout = 'vertical',
  headline,
  subhead,
  media,
  actions,
  children,
  style,
  ...rest
}: CardProps) {
  const horizontal = layout === 'horizontal';

  return (
    <article
      style={{
        borderRadius: 'var(--m3-shape-medium)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: horizontal ? 'row' : 'column',
        maxWidth: horizontal ? 480 : 360,
        ...cardSurface(variant),
        ...style,
      }}
      {...rest}
    >
      {media && (
        <div style={horizontal ? { flex: '0 0 120px', minHeight: 120 } : undefined}>{media}</div>
      )}
      <div
        style={{
          padding: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          flex: horizontal ? 1 : undefined,
        }}
      >
        {headline && <Typography variant="titleLarge">{headline}</Typography>}
        {subhead && (
          <Typography variant="bodyMedium" color="var(--m3-color-on-surface-variant)">
            {subhead}
          </Typography>
        )}
        {children}
      </div>
      {actions && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 8,
            padding: '8px 16px 16px',
          }}
        >
          {actions}
        </div>
      )}
    </article>
  );
}
