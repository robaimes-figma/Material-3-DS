import { Button } from '../Button/Button.js';
import { List, ListItem } from '../List/List.js';
import { Typography } from '../Typography/Typography.js';

export interface ListDialogItem {
  id: string;
  headline: string;
  supportingText?: string;
}

export interface ListDialogProps {
  open: boolean;
  title: string;
  items: ListDialogItem[];
  selectedId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  scrollable?: boolean;
}

export function ListDialog({
  open,
  title,
  items,
  selectedId,
  onSelect,
  onClose,
  scrollable = false,
}: ListDialogProps) {
  if (!open) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'color-mix(in srgb, var(--m3-color-scrim) 32%, transparent)',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--m3-color-surface-container-high)',
          borderRadius: 'var(--m3-shape-extra-large)',
          maxWidth: 312,
          width: 'calc(100% - 48px)',
          maxHeight: scrollable ? '80vh' : undefined,
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--m3-elevation-3)',
        }}
      >
        <Typography variant="headlineSmall" style={{ padding: '24px 24px 16px' }}>
          {title}
        </Typography>
        <List
          style={{
            overflow: scrollable ? 'auto' : undefined,
            flex: scrollable ? 1 : undefined,
          }}
        >
          {items.map((item, index) => (
            <ListItem
              key={item.id}
              headline={item.headline}
              supportingText={item.supportingText}
              selected={item.id === selectedId}
              divider={index < items.length - 1}
              onClick={() => {
                onSelect(item.id);
                onClose();
              }}
            />
          ))}
        </List>
        <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 16px 16px' }}>
          <Button variant="text" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
