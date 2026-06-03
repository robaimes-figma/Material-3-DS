import type { Meta, StoryObj } from '@storybook/react';
import { lightScheme, tokens } from '@material-3-ds/tokens';
import { Typography } from '@material-3-ds/react';
import { MatrixCell, MatrixGrid } from '../src/decorators';

const meta: Meta = {
  title: 'Tokens',
};

export default meta;

export const ColorScheme: StoryObj = {
  name: 'Semantic colors',
  render: () => {
    const scheme = lightScheme;
    const keys = Object.keys(scheme) as (keyof typeof scheme)[];
    return (
      <div>
        <Typography variant="headlineSmall" style={{ marginBottom: 16 }}>
          Light scheme (sample)
        </Typography>
        <MatrixGrid columns={4}>
          {keys.slice(0, 20).map((key) => (
            <MatrixCell key={key} label={key}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  backgroundColor: scheme[key],
                  border: '1px solid var(--m3-color-outline-variant)',
                }}
              />
            </MatrixCell>
          ))}
        </MatrixGrid>
      </div>
    );
  },
};

export const TypographyScale: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {(Object.keys(tokens.typography) as (keyof typeof tokens.typography)[]).map((role) => (
        <Typography key={role} variant={role}>
          {role} — The quick brown fox
        </Typography>
      ))}
    </div>
  ),
};

export const Shape: StoryObj = {
  render: () => (
    <MatrixGrid columns={5}>
      {Object.entries(tokens.shape).map(([name, px]) => (
        <MatrixCell key={name} label={`${name} (${px}px)`}>
          <div
            style={{
              width: 64,
              height: 64,
              backgroundColor: 'var(--m3-color-primary-container)',
              borderRadius: px >= 100 ? 9999 : px,
            }}
          />
        </MatrixCell>
      ))}
    </MatrixGrid>
  ),
};
