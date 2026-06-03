import type { CSSProperties, ElementType, ReactNode } from 'react';
import type { TypographyRole } from '@material-3-ds/tokens';
import { typographyStyle } from '../../utils/styles.js';

const defaultElement: Record<TypographyRole, ElementType> = {
  displayLarge: 'h1',
  displayMedium: 'h1',
  displaySmall: 'h2',
  headlineLarge: 'h2',
  headlineMedium: 'h3',
  headlineSmall: 'h4',
  titleLarge: 'h3',
  titleMedium: 'h4',
  titleSmall: 'h5',
  bodyLarge: 'p',
  bodyMedium: 'p',
  bodySmall: 'p',
  labelLarge: 'span',
  labelMedium: 'span',
  labelSmall: 'span',
};

export interface TypographyProps {
  variant: TypographyRole;
  as?: ElementType;
  id?: string;
  color?: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}

export function Typography({
  variant,
  as,
  id,
  color,
  className,
  style,
  children,
}: TypographyProps) {
  const Component = as ?? defaultElement[variant];
  return (
    <Component
      id={id}
      className={className}
      style={{
        ...typographyStyle(variant),
        color: color ?? 'inherit',
        ...style,
      }}
    >
      {children}
    </Component>
  );
}
