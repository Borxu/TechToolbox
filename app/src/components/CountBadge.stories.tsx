import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { CountBadge } from './Badges';

const meta = {
  title: 'Navigation/Count badge',
  component: CountBadge,
  args: { count: 1, on: 'white' },
  argTypes: {
    count: { description: 'How many.' },
    on: {
      description: 'The colour behind it: white on the tabs, and red on the bell.',
      control: 'radio',
      options: ['white', 'red'],
    },
  },
  decorators: [
    (Story, { args }) => (
      <div className={`flex rounded-75 p-200 ${args.on === 'red' ? 'bg-background-brand' : ''}`}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    hug: true,
    docs: { description: { component: 'The number on a tab or on the bell.' } },
    notes: { figma: 'TT System / Count badge' } satisfies PageNotes,
  },
} satisfies Meta<typeof CountBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnATab: Story = { name: 'On a tab' };
export const OnTheBell: Story = {
  name: 'On the bell',
  args: { on: 'red', count: 2 },
  parameters: { about: 'The colours are the other way around.' },
};
export const TwoDigits: Story = {
  name: 'Two digits',
  args: { count: 12 },
  parameters: { about: 'One digit is always a circle. Two digits make it wider, never taller.' },
};
