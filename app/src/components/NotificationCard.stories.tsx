import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { NotificationCard } from './Cards';

const meta = {
  title: 'Messages/Notification card',
  component: NotificationCard,
  args: {
    icon: 'calendar-check',
    title: 'Ready for pickup',
    time: 'Now',
    message: 'Canon C100 is approved and ready. Pick it up by Friday, Dec 18, 2026, 5:00 pm.',
    strong: 'Friday, Dec 18, 2026, 5:00 pm',
    isNew: true,
    link: { label: 'See pickup details', onSelect: () => {} },
  },
  argTypes: {
    icon: { description: 'The kind of notification.' },
    title: { description: 'What happened, in a few words.' },
    message: { description: 'The item, and what to do by when.' },
  },
  parameters: {
    docs: { description: { component: 'One message on the Notifications page.' } },
    notes: {
      figma: 'TT System / Notification card',
      decisions: [
        {
          title: 'A red dot is enough',
          date: 'Dec 27, 2026',
          text: 'New notifications had a grey background at first. After five versions, the cards are all white, and the dot alone shows what is new.',
        },
        {
          title: 'No link to nowhere',
          date: 'Dec 28, 2026',
          text: 'When the moment has passed and people can no longer act on a notification, its link is removed. The message stays.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves from link to link.'],
        ['Enter or Space', 'Opens the page.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof NotificationCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const New: Story = {};
export const Read: Story = {
  args: { isNew: false, time: '3h' },
  parameters: { about: 'The dot is gone, and the link still works.' },
};
export const Passed: Story = {
  args: {
    icon: 'check-circle',
    title: 'Return complete',
    time: '1d',
    message: 'Canon C100 was returned, complete and in good condition.',
    strong: undefined,
    isNew: false,
    link: undefined,
  },
  parameters: { about: 'There is nothing left to do, so there is no link.' },
};
