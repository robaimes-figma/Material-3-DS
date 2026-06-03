import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  leadingIcon?: ReactNode;
  onClear?: () => void;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { leadingIcon, onClear, value, style, ...rest },
  ref,
) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        minHeight: 56,
        padding: '0 16px',
        borderRadius: 'var(--m3-shape-full)',
        backgroundColor: 'var(--m3-color-surface-container-highest)',
      }}
    >
      {leadingIcon ?? <span aria-hidden>⌕</span>}
      <input
        ref={ref}
        type="search"
        value={value}
        placeholder="Search"
        style={{
          flex: 1,
          border: 'none',
          outline: 'none',
          background: 'transparent',
          color: 'var(--m3-color-on-surface)',
          fontSize: 16,
          fontFamily: 'inherit',
          ...style,
        }}
        {...rest}
      />
      {value && onClear && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={onClear}
          style={{
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: 'var(--m3-color-on-surface-variant)',
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
});
