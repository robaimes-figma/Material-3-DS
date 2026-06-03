import { createContext, forwardRef, useContext, type InputHTMLAttributes, type ReactNode } from 'react';

interface RadioGroupContextValue {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  children: ReactNode;
  orientation?: 'horizontal' | 'vertical';
}

export function RadioGroup({
  name,
  value,
  onChange,
  children,
  orientation = 'vertical',
}: RadioGroupProps) {
  return (
    <RadioGroupContext.Provider value={{ name, value, onChange }}>
      <div
        role="radiogroup"
        style={{
          display: 'flex',
          flexDirection: orientation === 'vertical' ? 'column' : 'row',
          gap: orientation === 'vertical' ? 8 : 16,
        }}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'name'> {
  value: string;
  label?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { value, label, onChange, checked, ...rest },
  ref,
) {
  const ctx = useContext(RadioGroupContext);
  const isChecked = ctx ? ctx.value === value : checked;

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
        type="radio"
        name={ctx?.name}
        value={value}
        checked={isChecked}
        onChange={(e) => {
          ctx?.onChange?.(value);
          onChange?.(e);
        }}
        style={{ width: 20, height: 20, accentColor: 'var(--m3-color-primary)' }}
        {...rest}
      />
      {label}
    </label>
  );
});
