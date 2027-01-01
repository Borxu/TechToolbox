import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { Note } from './Cards';

const meta = {
  title: 'Messages/Note',
  component: Note,
  args: { tone: 'success', title: 'Show this screen at the cage', children: 'The Cage Monitor checks off each item with you before you take it.' },
  argTypes: {
    tone: { control: 'radio', options: ['success', 'danger', 'warning'] },
    title: { description: 'The message, in a few words.' },
    children: { description: 'What to do about it.', control: 'text' },
  },
  parameters: {
    docs: { description: { component: 'A message at the top of a screen, about the whole screen.' } },
    notes: {
      figma: 'TT System / Note',
      decisions: [
        {
          title: 'Colour instead of grey',
          date: 'Dec 27, 2026',
          text: 'Notes were grey at first. In light green, red and amber, people can tell what kind of message it is before they read it. The text stays dark, because coloured text is hard to read there.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof Note>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Ready: Story = {};
export const Problem: Story = {
  args: {
    tone: 'danger',
    title: 'This item is overdue',
    children: "It was due Jan 18, 2027, 10:00 am. Late-return rules apply until it's back at the cage.",
  },
  parameters: { about: 'For a problem or an overdue item.' },
};
export const KnowFirst: Story = {
  name: 'Something to know first',
  args: { tone: 'warning', title: 'The rules have been updated', children: 'Read the updated rules and accept them to continue.' },
  parameters: { about: 'For something to know before going on.' },
};
