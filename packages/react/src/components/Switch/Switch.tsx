import { forwardRef, type InputHTMLAttributes } from 'react';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
}

export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { label, ...rest },
  ref,
) {
  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 12,
        cursor: rest.disabled ? 'not-allowed' : 'pointer',
        color: 'var(--m3-color-on-surface)',
        fontSize: 14,
      }}
    >
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        style={{
          width: 52,
          height: 32,
          accentColor: 'var(--m3-color-primary)',
        }}
        {...rest}
      />
      {label}
    </label>
  );
});
