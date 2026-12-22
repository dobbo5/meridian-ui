import { withThemeByClassName } from '@storybook/addon-themes';
import { applicationConfig, type AngularRenderer, type Preview } from '@storybook/angular';
import { setCompodocJson } from '@storybook/addon-docs/angular';

import docJson from '../documentation.json';
import { provideMeridianUi } from '../src/theme';

setCompodocJson(docJson);

const preview: Preview = {
  tags: ['autodocs'],
  decorators: [
    applicationConfig({ providers: [provideMeridianUi()] }),
    withThemeByClassName<AngularRenderer>({
      themes: { light: '', dark: 'mrd-dark' },
      defaultTheme: 'light',
    }),
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: {
      expanded: true,
      matchers: { color: /(background|color)$/i, date: /Date$/i },
    },
    options: {
      storySort: {
        order: ['Introduction', 'Actions', 'Forms', 'Data', 'Feedback', 'Layout'],
      },
    },
  },
};

export default preview;
