import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { ItemCard } from './ItemCard';

const nothing = () => {};

const meta = {
  title: 'Items/Item card',
  component: ItemCard,
  args: { name: 'Canon C100', detail: 'Cameras', badge: { label: 'Available', tone: 'success' }, onSelect: nothing },
  argTypes: { name: { description: 'The name of the item or the kit.' }, photo: { control: false } },
  parameters: {
    docs: {
      description: {
        component: 'One item, on Home and in the lists of Requested, Ready and Active. Selecting it opens its details.',
      },
    },
    notes: {
      figma: 'TT System / Item card',
      decisions: [
        {
          title: 'No dates on Home',
          date: 'Dec 31, 2026',
          text: 'Home stays compact, so it shows no due dates and no time left. They are one step away: on the page of the item, and in Requested, Ready and Active.',
        },
        {
          title: 'Only the time left turns red',
          date: 'Jan 1, 2027',
          text: 'With less than 24 hours left, the time left is red. The rest of the card stays the same.',
        },
        {
          title: 'No hover or pressed',
          date: 'Dec 30, 2026',
          text: "Claude suggested both, and they were left out. There is no hover on a phone, and pressed is gone before people notice it. The screen also shouldn't turn into a disco. People who use a keyboard still see where they are.",
        },
      ],
      keyboard: [
        ['Tab', 'Moves from card to card.'],
        ['Enter or Space', 'Opens the item.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof ItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OnHome: Story = { name: 'On Home' };

export const WithDates: Story = {
  name: 'With dates',
  args: {
    badge: { label: 'Active', tone: 'neutral' },
    dates: { lines: ['Due Dec 21, 2026, 2:30 pm'], timeLeft: '2 days, 5 hours left' },
  },
  parameters: {
    about: 'Only in Requested, Ready and Active. The order is always name, category, badge, and then the dates.',
  },
};

export const LessThan24Hours: Story = {
  name: 'Less than 24 hours',
  args: {
    badge: { label: 'Active', tone: 'neutral' },
    dates: { lines: ['Due Dec 21, 2026, 2:30 pm'], timeLeft: '3 hours left', dueSoon: true },
  },
  parameters: { about: 'The time left turns red.' },
};

export const WithoutChevron: Story = {
  name: 'Without chevron',
  args: { onSelect: undefined },
  parameters: {
    about: 'At the top of a screen that is already about this item. The card opens nothing, so it has no chevron.',
  },
};
