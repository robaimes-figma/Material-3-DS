import { useState, type ReactNode } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
  defaultExpanded?: string[];
}

export function Accordion({
  items,
  allowMultiple = false,
  defaultExpanded = [],
}: AccordionProps) {
  const [expanded, setExpanded] = useState<Set<string>>(new Set(defaultExpanded));

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        if (!allowMultiple) next.clear();
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div style={{ width: '100%', maxWidth: 560 }}>
      {items.map((item, index) => {
        const isOpen = expanded.has(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              disabled={item.disabled}
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                minHeight: 56,
                padding: '8px 16px',
                border: 'none',
                background: 'transparent',
                cursor: item.disabled ? 'not-allowed' : 'pointer',
                opacity: item.disabled ? 0.38 : 1,
                color: 'var(--m3-color-on-surface)',
              }}
            >
              <Typography variant="titleMedium">{item.title}</Typography>
              <span aria-hidden style={{ transform: isOpen ? 'rotate(180deg)' : undefined }}>
                ▾
              </span>
            </button>
            {isOpen && (
              <div style={{ padding: '0 16px 16px', color: 'var(--m3-color-on-surface-variant)' }}>
                {item.content}
              </div>
            )}
            {index < items.length - 1 && (
              <hr style={{ border: 'none', borderTop: '1px solid var(--m3-color-outline-variant)', margin: 0 }} />
            )}
          </div>
        );
      })}
    </div>
  );
}
