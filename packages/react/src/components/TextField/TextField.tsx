import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { Typography } from '../Typography/Typography.js';
import { mergeStyles } from '../../utils/styles.js';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  supportingText?: string;
  error?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  function TextField(
    {
      label,
      supportingText,
      error = false,
      leadingIcon,
      trailingIcon,
      disabled,
      id: idProp,
      style,
      ...rest
    },
    ref,
  ) {
    const autoId = useId();
    const id = idProp ?? autoId;
    const supportId = `${id}-support`;

    return (
      <label
        htmlFor={id}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          width: '100%',
          maxWidth: 360,
        }}
      >
        <Typography variant="bodySmall" color="var(--m3-color-on-surface-variant)">
          {label}
        </Typography>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            minHeight: 56,
            padding: '4px 16px',
            borderRadius: 'var(--m3-shape-extra-small) var(--m3-shape-extra-small) 0 0',
            borderBottom: `1px solid ${error ? 'var(--m3-color-error)' : 'var(--m3-color-on-surface-variant)'}`,
            backgroundColor: 'var(--m3-color-surface-container-highest)',
          }}
        >
          {leadingIcon}
          <input
            ref={ref}
            id={id}
            disabled={disabled}
            aria-invalid={error}
            aria-describedby={supportingText ? supportId : undefined}
            style={mergeStyles(
              {
                flex: 1,
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: 'var(--m3-color-on-surface)',
                fontSize: 16,
                lineHeight: '24px',
                fontFamily: 'inherit',
              },
              style,
            )}
            {...rest}
          />
          {trailingIcon}
        </div>
        {supportingText && (
          <Typography
            id={supportId}
            variant="bodySmall"
            color={error ? 'var(--m3-color-error)' : 'var(--m3-color-on-surface-variant)'}
          >
            {supportingText}
          </Typography>
        )}
      </label>
    );
  },
);
