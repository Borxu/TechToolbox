import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { StatusBadge } from './Badges';
import { ItemPhoto } from './ItemPhoto';

const meta = {
  title: 'Items/Item photo',
  component: ItemPhoto,
  args: { size: 'large', badges: <StatusBadge label="Available" tone="success" /> },
  argTypes: {
    photo: { description: 'The picture, and one size setting for the item.', control: false },
    badges: { control: false },
  },
  parameters: {
    docs: {
      description: {
        component:
          'The photo at the top of a details page, with the status of the item. The examples here have no photo yet.',
      },
    },
    notes: {
      figma: 'TT System / Item photo',
      decisions: [
        {
          title: 'Every item looks the same size',
          date: 'Dec 27, 2026',
          text: 'Photos come with different amounts of white space, so the same setting makes one item look large and another small. Each item gets its own size once, when its photo is uploaded, and it is used wherever the photo appears.',
        },
        {
          title: 'Why it is a component',
          date: 'Dec 30, 2026',
          text: 'The sizes of the photos were fixed by hand three times. That showed it needed a rule, not another fix.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof ItemPhoto>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Large: Story = {};
export const Medium: Story = {
  args: {
    size: 'medium',
    badges: (
      <>
        <StatusBadge label="Active" tone="neutral" />
        <StatusBadge label="1 in queue" tone="neutral" />
      </>
    ),
  },
  parameters: { about: 'On Ready and Active loan details, where the dates matter more than the photo.' },
};
