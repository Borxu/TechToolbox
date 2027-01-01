import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { LinkCard } from './Cards';

const meta = {
  title: 'Navigation/Link card',
  component: LinkCard,
  args: { title: 'Rules and penalties', onSelect: () => {} },
  argTypes: {
    title: { description: 'The title of the page it opens.' },
    onSelect: { description: 'Opens the page.' },
  },
  parameters: {
    docs: { description: { component: 'Opens another page, such as Rules and penalties or Cage hours and location.' } },
    notes: {
      figma: 'TT System / Link card',
      decisions: [
        {
          title: 'No hover or pressed',
          date: 'Dec 30, 2026',
          text: 'The same decision as on the item card: the app is mainly for phones, and the screen should stay calm.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves to the card.'],
        ['Enter or Space', 'Opens the page.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof LinkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
