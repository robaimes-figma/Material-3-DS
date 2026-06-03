export interface DividerProps {
  inset?: boolean;
}

export function Divider({ inset = false }: DividerProps) {
  return (
    <hr
      style={{
        border: 'none',
        borderTop: '1px solid var(--m3-color-outline-variant)',
        margin: inset ? '0 16px' : 0,
        width: inset ? 'auto' : '100%',
      }}
    />
  );
}
