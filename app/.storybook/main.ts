import type { StorybookConfig } from '@storybook/react-vite';

export default {
  stories: ['../src/docs/*.mdx', '../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/react-vite',
  core: { disableTelemetry: true },
  // The order of the pages on the left
  storySorts: (existing = []) => [
    ...existing,
    {
      method: 'alphabetical',
      order: [
        'Start here',
        'Foundations',
        ['Tokens explained', 'Colour', 'Spacing', 'Typography', 'Layout', 'Corners', 'Icons', 'Accessibility'],
        'Actions',
        'Navigation',
        ['Top bar', 'Tab bar'],
        'Items',
        ['Item card', 'Status badge'],
        'Messages',
        'Forms',
      ],
    },
  ],
} satisfies StorybookConfig;
