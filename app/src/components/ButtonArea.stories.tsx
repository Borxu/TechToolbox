import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { Button } from './Button';
import { ButtonArea, WithReason } from './ButtonArea';
import { Checkbox } from './Checkbox';

const nothing = () => {};

const meta = {
  title: 'Actions/Button area',
  component: ButtonArea,
  args: { children: <Button>Request</Button> },
  argTypes: { children: { description: 'One or two buttons.', control: false } },
  parameters: {
    edgeToEdge: true,
    docs: {
      description: {
        component:
          'Keeps the buttons at the bottom of the screen, within reach of a thumb, while the content scrolls behind it.',
      },
    },
    notes: {
      figma: 'TT System / Button area',
      decisions: [
        {
          title: 'Why it is a component',
          date: 'Dec 30, 2026',
          text: 'It is on 28 of the 48 screens reviewed. When the space between two buttons changed from 16 to 12 px, it had to be fixed screen by screen. Now a change like that is made once.',
        },
        {
          title: 'The reason is next to the button',
          date: 'Dec 30, 2026',
          text: 'A disabled button without an explanation leaves people guessing. The reason is right under it, with a link to the rules.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof ButtonArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const OneButton: Story = { name: 'One button' };

export const TwoButtons: Story = {
  name: 'Two buttons',
  args: {
    children: (
      <>
        <Button>Accept</Button>
        <Button variant="secondary">Decline</Button>
      </>
    ),
  },
  parameters: { about: 'The main action is on top, 12 px above the second one.' },
};

export const DisabledWithAReason: Story = {
  name: 'Disabled with a reason',
  args: {
    children: (
      <>
        <WithReason reason="You can't extend this loan because someone is waiting for this item." onRules={nothing}>
          <Button disabled>Extend loan</Button>
        </WithReason>
        <Button variant="secondary">Report a problem</Button>
      </>
    ),
  },
  parameters: { about: 'When an action is not possible, the button stays and says why.' },
};

export const WithACheckbox: Story = {
  name: 'With a checkbox',
  args: {
    children: (
      <>
        <Checkbox label="I've read the rules and penalties" checked={false} onChange={nothing} disabled />
        <Button disabled>Accept</Button>
      </>
    ),
  },
  parameters: {
    about:
      'On Rules and penalties and on the Loan agreement. The checkbox is disabled until people scroll to the end, and Accept is disabled until it is checked.',
  },
};
