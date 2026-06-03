import type { HTMLAttributes, ReactNode } from 'react';

export type ListDensity = 'default' | 'comfortable' | 'compact';

const densityPadding: Record<ListDensity, string> = {
  default: '8px 0',
  comfortable: '4px 0',
  compact: '0',
};

export interface ListProps extends HTMLAttributes<HTMLUListElement> {
  density?: ListDensity;
  children: ReactNode;
}

export function List({ density = 'default', children, style, ...rest }: ListProps) {
  return (
    <ul
      style={{
        listStyle: 'none',
        margin: 0,
        padding: densityPadding[density],
        ...style,
      }}
      {...rest}
    >
      {children}
    </ul>
  );
}

export interface ListItemProps extends HTMLAttributes<HTMLLIElement> {
  headline: string;
  supportingText?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  divider?: boolean;
  density?: ListDensity;
  onClick?: () => void;
}

const itemMinHeight: Record<ListDensity, number> = {
  default: 72,
  comfortable: 64,
  compact: 48,
};

export function ListItem({
  headline,
  supportingText,
  leading,
  trailing,
  selected,
  disabled,
  divider = false,
  density = 'default',
  onClick,
  style,
  ...rest
}: ListItemProps) {
  const interactive = Boolean(onClick) && !disabled;

  return (
    <li
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={disabled ? undefined : onClick}
      onKeyDown={
        interactive
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick?.();
              }
            }
          : undefined
      }
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        minHeight: itemMinHeight[density],
        padding: density === 'compact' ? '8px 16px' : '12px 16px',
        backgroundColor: selected ? 'var(--m3-color-secondary-container)' : 'transparent',
        color: selected ? 'var(--m3-color-on-secondary-container)' : 'var(--m3-color-on-surface)',
        cursor: interactive ? 'pointer' : 'default',
        opacity: disabled ? 0.38 : 1,
        borderBottom: divider ? '1px solid var(--m3-color-outline-variant)' : undefined,
        ...style,
      }}
      {...rest}
    >
      {leading && <span style={{ flexShrink: 0 }}>{leading}</span>}
      <span style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 16, lineHeight: '24px', fontWeight: 400 }}>{headline}</div>
        {supportingText && (
          <div
            style={{
              fontSize: 14,
              lineHeight: '20px',
              color: 'var(--m3-color-on-surface-variant)',
              marginTop: 2,
            }}
          >
            {supportingText}
          </div>
        )}
      </span>
      {trailing && <span style={{ flexShrink: 0 }}>{trailing}</span>}
    </li>
  );
}
