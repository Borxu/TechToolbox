import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { TopBar } from './TopBar';

const nothing = () => {};

const meta = {
  title: 'Navigation/Top bar',
  component: TopBar,
  args: { title: 'TechToolbox', onNotifications: nothing, onProfile: nothing, unread: 2 },
  argTypes: {
    title: { description: 'The title of the screen.' },
    onNotifications: { description: 'Shows the bell, and opens Notifications.' },
    onProfile: { description: 'Shows the profile icon, and opens Profile.' },
  },
  parameters: {
    edgeToEdge: true,
    docs: {
      description: {
        component: 'Says where people are, and takes them back, to their notifications and to their profile.',
      },
    },
    notes: {
      figma: 'TT System / Top bar',
      decisions: [
        {
          title: 'The title says it in full',
          date: 'Dec 22, 2026',
          text: 'There is no room for a full title under the icon of a tab. So the tab says Requested, and the top bar says Requested items.',
        },
        {
          title: 'A number on the bell, not a dot',
          date: 'Dec 22, 2026',
          text: 'The number says how many notifications are new.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves from the back button to the bell and the profile.'],
        ['Enter or Space', 'Selects it.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof TopBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};
export const Details: Story = {
  args: { title: 'Item details', onBack: nothing, unread: 0 },
  parameters: { about: 'On a screen that opens from another one. Nothing shows on the bell when everything is read.' },
};
export const BackAndTitle: Story = {
  name: 'Back and title',
  args: { title: 'Notifications', onBack: nothing, onNotifications: undefined, onProfile: undefined },
  parameters: { about: 'On Notifications and Profile themselves.' },
};
export const TitleOnly: Story = {
  name: 'Title only',
  args: { onNotifications: undefined, onProfile: undefined },
  parameters: { about: 'Before people are in the app, on Landing and while they accept the rules.' },
};
