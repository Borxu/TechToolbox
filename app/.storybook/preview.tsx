import type { Preview } from '@storybook/react-vite';
import { useEffect, type CSSProperties } from 'react';
import { ComponentPage } from '../src/docs/ComponentPage';
import '../src/styles/index.css';
import './docs.css';
import { theme } from './theme';

/** To see the app in another school's colour. Only brand-500 changes, as in Foundations / Colour. */
const schoolColours: Record<string, string | undefined> = {
  york: undefined,
  blue: '#1f5fbf',
  green: '#0f6b4f',
  purple: '#6b3fa0',
};

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, sort: 'requiredFirst' },
    docs: { theme, page: ComponentPage, codePanel: false },
  },
  globalTypes: {
    school: {
      description: 'School colour',
      toolbar: {
        icon: 'paintbrush',
        title: 'School colour',
        dynamicTitle: true,
        items: [
          { value: 'york', title: 'York red' },
          { value: 'blue', title: 'Another school: blue' },
          { value: 'green', title: 'Another school: green' },
          { value: 'purple', title: 'Another school: purple' },
        ],
      },
    },
  },
  initialGlobals: { school: 'york' },
  decorators: [
    (Story, { globals, parameters }) => {
      const colour = schoolColours[globals.school as string];
      useEffect(() => {
        const root = document.documentElement;
        if (colour) root.style.setProperty('--brand-500', colour);
        else root.style.removeProperty('--brand-500');
      }, [colour]);
      // Bars go from edge to edge. Everything else is as wide as the content of a 390 px screen.
      return (
        <div style={{ width: parameters.hug ? undefined : parameters.edgeToEdge ? 390 : 358, maxWidth: '100%', '--phone-width': '390px' } as CSSProperties}>
          <Story />
        </div>
      );
    },
  ],
};

export default preview;
