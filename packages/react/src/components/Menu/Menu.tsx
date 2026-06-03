import { useEffect, useRef, type ReactNode } from 'react';
import { Divider } from '../Divider/Divider.js';

export interface MenuItemProps {
  id: string;
  label: string;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  dividerAfter?: boolean;
}

export interface MenuProps {
  open: boolean;
  anchorRef: React.RefObject<HTMLElement | null>;
  items: MenuItemProps[];
  onSelect: (id: string) => void;
  onClose: () => void;
}

export function Menu({ open, anchorRef, items, onSelect, onClose }: MenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (e: MouseEvent) => {
      if (
        menuRef.current?.contains(e.target as Node) ||
        anchorRef.current?.contains(e.target as Node)
      ) {
        return;
      }
      onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const rect = anchorRef.current?.getBoundingClientRect();
  const top = rect ? rect.bottom + 8 : 0;
  const left = rect ? rect.left : 0;

  return (
    <div
      ref={menuRef}
      role="menu"
      style={{
        position: 'fixed',
        top,
        left,
        minWidth: 200,
        maxWidth: 320,
        padding: '8px 0',
        backgroundColor: 'var(--m3-color-surface-container)',
        borderRadius: 'var(--m3-shape-extra-small)',
        boxShadow: 'var(--m3-elevation-2)',
        zIndex: 1200,
      }}
    >
      {items.map((item) => (
        <div key={item.id}>
          <button
            type="button"
            role="menuitem"
            disabled={item.disabled}
            onClick={() => {
              if (!item.disabled) {
                onSelect(item.id);
                onClose();
              }
            }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              width: '100%',
              minHeight: 48,
              padding: '8px 16px',
              border: 'none',
              background: item.selected ? 'var(--m3-color-secondary-container)' : 'transparent',
              color: item.selected
                ? 'var(--m3-color-on-secondary-container)'
                : 'var(--m3-color-on-surface)',
              cursor: item.disabled ? 'not-allowed' : 'pointer',
              opacity: item.disabled ? 0.38 : 1,
              textAlign: 'left',
              fontSize: 14,
            }}
          >
            {item.leadingIcon}
            <span style={{ flex: 1 }}>{item.label}</span>
            {item.trailingIcon}
          </button>
          {item.dividerAfter && <Divider inset />}
        </div>
      ))}
    </div>
  );
}
