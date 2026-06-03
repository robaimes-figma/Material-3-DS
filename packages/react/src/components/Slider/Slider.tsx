import type { InputHTMLAttributes } from 'react';
import { Typography } from '../Typography/Typography.js';

export interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  showValue?: boolean;
  range?: boolean;
  value?: number;
  valueEnd?: number;
  onValueChange?: (value: number, valueEnd?: number) => void;
}

export function Slider({
  label,
  showValue = false,
  range = false,
  min: minProp = 0,
  max: maxProp = 100,
  value = 0,
  valueEnd,
  onValueChange,
  disabled,
  style,
  ...rest
}: SliderProps) {
  const min = Number(minProp);
  const max = Number(maxProp);

  if (range) {
    const low = value;
    const high = valueEnd ?? max;
    return (
      <div style={{ width: '100%', maxWidth: 320 }}>
        {label && (
          <Typography variant="bodySmall" color="var(--m3-color-on-surface-variant)" style={{ marginBottom: 8 }}>
            {label}
          </Typography>
        )}
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <input
            type="range"
            min={min}
            max={max}
            value={low}
            disabled={disabled}
            onChange={(e) => onValueChange?.(Number(e.target.value), high)}
            style={{ flex: 1, accentColor: 'var(--m3-color-primary)', ...style }}
            {...rest}
          />
          <input
            type="range"
            min={min}
            max={max}
            value={high}
            disabled={disabled}
            onChange={(e) => onValueChange?.(low, Number(e.target.value))}
            style={{ flex: 1, accentColor: 'var(--m3-color-primary)' }}
          />
        </div>
        {showValue && (
          <Typography variant="labelSmall" color="var(--m3-color-on-surface-variant)" style={{ marginTop: 4 }}>
            {low} – {high}
          </Typography>
        )}
      </div>
    );
  }

  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <Typography variant="bodySmall" color="var(--m3-color-on-surface-variant)">
            {label}
          </Typography>
          {showValue && (
            <Typography variant="labelSmall" color="var(--m3-color-on-surface-variant)">
              {value}
            </Typography>
          )}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(e) => onValueChange?.(Number(e.target.value))}
        style={{ width: '100%', accentColor: 'var(--m3-color-primary)', ...style }}
        {...rest}
      />
    </div>
  );
}
