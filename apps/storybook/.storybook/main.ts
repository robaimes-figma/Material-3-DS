import type { StorybookConfig } from '@storybook/react-vite';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { mergeConfig } from 'vite';

const root = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(root, '../../..');

const config: StorybookConfig = {
  stories: ['../stories/**/*.mdx', '../stories/**/*.stories.@(ts|tsx)'],
  addons: [
    '@storybook/addon-essentials',
    '@storybook/addon-themes',
  ],
  framework: {
    name: '@storybook/react-vite',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  async viteFinal(base) {
    return mergeConfig(base, {
      resolve: {
        alias: {
          '@material-3-ds/react': resolve(repoRoot, 'packages/react/src'),
          '@material-3-ds/tokens': resolve(repoRoot, 'packages/tokens/src'),
        },
      },
    });
  },
};

export default config;
