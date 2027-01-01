import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { StatusBadge } from './Badges';

const meta = {
  title: 'Items/Status badge',
  component: StatusBadge,
  args: { label: 'Available', tone: 'success' },
  argTypes: {
    label: { description: 'The status, in words.' },
    tone: { description: 'Green, red or neutral.', control: 'radio', options: ['neutral', 'success', 'danger'] },
  },
  parameters: {
    hug: true,
    docs: { description: { component: 'Says where an item is, in one or two words.' } },
    notes: {
      figma: 'TT System / Status badge',
      guidelines: [
        {
          do: {
            example: (
              <div className="flex justify-center">
                <StatusBadge label="1 in queue" tone="neutral" />
              </div>
            ),
            text: 'Show one badge on an item.',
          },
          dont: {
            example: (
              <div className="flex justify-center gap-75">
                <StatusBadge label="Kit" tone="neutral" />
                <StatusBadge label="On loan" tone="neutral" />
                <StatusBadge label="1 in queue" tone="neutral" />
              </div>
            ),
            text: 'Add badges for things that are not a status. Kit is a category.',
          },
        },
      ],
      decisions: [
        {
          title: 'Three colours, not five',
          date: 'Dec 25, 2026',
          text: 'Five colours would confuse people. Green means they can have it, red means it is overdue, and everything else is neutral.',
        },
        {
          title: 'An outline, not a solid colour',
          date: 'Dec 25, 2026',
          text: 'A solid red badge was too prominent, and busy when there were several in a list.',
        },
        {
          title: 'Only the borrower sees Overdue',
          date: 'Dec 25, 2026',
          text: 'Everyone else sees the same item as On loan, in neutral.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof StatusBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const EveryStatus: Story = {
  name: 'Every status',
  render: () => (
    <div className="flex max-w-[358px] flex-wrap gap-100">
      <StatusBadge label="Overdue" tone="danger" />
      <StatusBadge label="Ready" tone="success" />
      <StatusBadge label="Active" tone="neutral" />
      <StatusBadge label="Waiting for approval" tone="neutral" />
      <StatusBadge label="You're 2nd in queue" tone="neutral" />
      <StatusBadge label="Available" tone="success" />
      <StatusBadge label="On hold" tone="neutral" />
      <StatusBadge label="On loan" tone="neutral" />
      <StatusBadge label="1 in queue" tone="neutral" />
      <StatusBadge label="Out for repair" tone="neutral" />
    </div>
  ),
  parameters: { about: 'In the order that the items have on Home.' },
};

export const SomeoneIsWaiting: Story = {
  name: 'Someone is waiting',
  render: () => (
    <div className="flex flex-col items-start gap-50">
      <StatusBadge label="Active" tone="neutral" />
      <StatusBadge label="1 in queue" tone="neutral" />
    </div>
  ),
  parameters: {
    about:
      'The one place with two badges: a loan that someone else is waiting for. The main status is on top, and the queue is 4 px below it.',
  },
};
