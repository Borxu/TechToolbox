import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { Button } from './Button';

const meta = {
  title: 'Actions/Button',
  component: Button,
  args: { children: 'Request', variant: 'primary', disabled: false },
  argTypes: {
    children: { description: 'The label. Sentence case, and it starts with a verb.', control: 'text' },
    disabled: { description: 'For an action that is not possible yet.', control: 'boolean' },
    className: { table: { disable: true } },
  },
  parameters: {
    docs: {
      description: {
        component:
          'For the main action on a screen, and the second one under it. A button is always as wide as the content.',
      },
    },
    notes: {
      figma: 'TT System / Button',
      guidelines: [
        {
          do: {
            example: (
              <div className="flex flex-col gap-150">
                <Button>Accept</Button>
                <Button variant="secondary">Decline</Button>
              </div>
            ),
            text: 'Stack two buttons, 12 px apart, with one main action.',
          },
          dont: {
            example: (
              <div className="flex gap-150">
                <Button>Accept</Button>
                <Button>Decline</Button>
              </div>
            ),
            text: 'Put buttons side by side, or use two main actions.',
          },
        },
      ],
      decisions: [
        {
          title: 'Light red for hover, not grey',
          date: 'Dec 30, 2026',
          text: 'Claude drafted hover and pressed on the second button in grey. People could mistake that for the disabled button, so the designer chose a very light tint of the brand colour instead. The idea comes from an earlier system, CloudOps, where a desaturated blue does the same job.',
        },
        {
          title: 'No hover or pressed on a phone',
          date: 'Dec 30, 2026',
          text: 'They show only with a mouse, for a possible desktop version. They are not part of the mobile app.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves to the button.'],
        ['Enter or Space', 'Selects it.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Main: Story = {};

export const Second: Story = {
  args: { children: 'Report a problem', variant: 'secondary' },
  parameters: {
    about: 'For anything that is not the main action. Extend loan and Cancel request are second buttons too: nothing that changes a loan or a request stands out as the thing to do.',
  },
};

export const WithIcon: Story = {
  name: 'With icon',
  args: { children: 'Camera', variant: 'secondary', icon: 'camera' },
  parameters: { about: 'An icon is always beside a label. It never replaces it.' },
};

export const Disabled: Story = {
  args: { children: 'Submit', disabled: true },
  parameters: {
    about:
      'It shows that the action exists but is not possible yet, such as Submit before the required fields are filled in.',
  },
};
