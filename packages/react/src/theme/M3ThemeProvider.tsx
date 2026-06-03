import {
  createContext,
  useContext,
  useMemo,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { getScheme, tokens, type ColorScheme } from '@material-3-ds/tokens';

export type ThemeMode = 'light' | 'dark';

export interface M3ThemeContextValue {
  mode: ThemeMode;
  scheme: ColorScheme;
  setMode?: (mode: ThemeMode) => void;
}

const M3ThemeContext = createContext<M3ThemeContextValue | null>(null);

export interface M3ThemeProviderProps {
  mode?: ThemeMode;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function M3ThemeProvider({
  mode = 'light',
  children,
  className,
  style,
}: M3ThemeProviderProps) {
  const value = useMemo(
    () => ({
      mode,
      scheme: getScheme(mode),
    }),
    [mode],
  );

  return (
    <M3ThemeContext.Provider value={value}>
      <div
        data-m3-theme={mode}
        className={className}
        style={{
          fontFamily: tokens.fontFamily.plain,
          color: 'var(--m3-color-on-background)',
          backgroundColor: 'var(--m3-color-background)',
          minHeight: '100%',
          ...style,
        }}
      >
        {children}
      </div>
    </M3ThemeContext.Provider>
  );
}

export function useM3Theme(): M3ThemeContextValue {
  const ctx = useContext(M3ThemeContext);
  if (!ctx) {
    throw new Error('useM3Theme must be used within M3ThemeProvider');
  }
  return ctx;
}
