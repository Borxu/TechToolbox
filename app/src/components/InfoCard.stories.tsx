import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { InfoCard } from './Cards';

const meta = {
  title: 'Messages/Info card',
  component: InfoCard,
  args: { icon: 'clock', title: 'Loan length', children: 'You can keep an item for 72 hours from pickup.' },
  argTypes: {
    icon: { description: 'Helps people find the right rule again.' },
    title: { description: 'What the rule is about.' },
    children: { description: 'The rule itself.', control: 'text' },
  },
  parameters: {
    docs: {
      description: { component: 'One rule, or one part of the agreement. Each page of rules is a list of these.' },
    },
    notes: {
      figma: 'TT System / Info card',
      decisions: [
        {
          title: 'Longer answers go in the rules',
          date: 'Dec 31, 2026',
          text: 'When people needed more information, it was added here and not as extra text, pop-ups or notifications on the other screens. Once people know a rule, they don’t want to read it again every time.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof InfoCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
