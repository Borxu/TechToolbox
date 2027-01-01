import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { TextSection } from './Cards';

const meta = {
  title: 'Items/Text section',
  component: TextSection,
  args: { title: 'Description', children: 'Everything you need to record a podcast or an interview.' },
  argTypes: {
    title: { description: 'What the text is about.' },
    children: { description: 'A paragraph, or a list.' },
  },
  parameters: {
    docs: {
      description: {
        component:
          'A title with a paragraph or a list. It has no outline, and it lines up with the text inside the cards.',
      },
    },
    notes: { figma: 'TT System / Text section' } satisfies PageNotes,
  },
} satisfies Meta<typeof TextSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Paragraph: Story = {};
export const List: Story = {
  args: {
    title: "What's included",
    children: [
      'NT-USB Mini Rode Mic',
      'AUDIO-TECHNICA Professional Studio Monitor Stereo Headphones',
      'ZOOM Handy Portable Digital Audio Recorder',
    ],
  },
  parameters: { about: 'A line that wraps starts under the text, never under the bullet.' },
};
