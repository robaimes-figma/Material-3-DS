import { forwardRef, type InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox({ label, style, ...rest }, ref) {
    return (
      <label
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          cursor: rest.disabled ? 'not-allowed' : 'pointer',
          color: 'var(--m3-color-on-surface)',
          fontSize: 14,
          lineHeight: '20px',
        }}
      >
        <input
          ref={ref}
          type="checkbox"
          style={{
            width: 18,
            height: 18,
            accentColor: 'var(--m3-color-primary)',
            ...style,
          }}
          {...rest}
        />
        {label}
      </label>
    );
  },
);
