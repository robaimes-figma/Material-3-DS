import type { Preview } from '@storybook/react';
import { withThemeByClassName } from '@storybook/addon-themes';
import { M3ThemeProvider } from '@material-3-ds/react';
import '../../../packages/react/src/styles/tokens.css';

const preview: Preview = {
  parameters: {
    layout: 'padded',
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    options: {
      storySort: {
        order: [
          'Docs',
          'Tokens',
          ['Color', 'Typography', 'Shape'],
          'Actions',
          'Inputs',
          'Containment',
          'Navigation',
          'Communication',
          'Data display',
        ],
      },
    },
  },
  decorators: [
    withThemeByClassName({
      themes: {
        light: '',
        dark: '',
      },
      defaultTheme: 'light',
    }),
    (Story, context) => {
      const mode = context.globals.theme === 'dark' ? 'dark' : 'light';
      return (
        <M3ThemeProvider mode={mode} style={{ padding: 16, minHeight: '100vh' }}>
          <Story />
        </M3ThemeProvider>
      );
    },
  ],
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'M3 color scheme',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
};

export default preview;
