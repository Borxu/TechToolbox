import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { DetailsCard } from './Cards';

const meta = {
  title: 'Items/Details card',
  component: DetailsCard,
  args: {
    left: { title: 'Loan length', value: '72 hours\nfrom pickup' },
    right: { title: 'Condition', value: 'Good' },
  },
  argTypes: {
    left: { description: 'The first fact: a title and a value.' },
    right: { description: 'The second fact. Its text is on the right.' },
  },
  parameters: {
    docs: { description: { component: 'Two facts side by side, on the details page of an item or a loan.' } },
    notes: { figma: 'TT System / Details card' } satisfies PageNotes,
  },
} satisfies Meta<typeof DetailsCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LessThan24Hours: Story = {
  name: 'Less than 24 hours',
  args: {
    left: { title: 'Due', value: 'Dec 21, 2026\n2:30 pm' },
    right: { title: 'Time left', value: '3 hours', danger: true },
  },
  parameters: { about: 'The time left turns red, as on the item card.' },
};
