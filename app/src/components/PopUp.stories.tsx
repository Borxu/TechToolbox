import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { Button } from './Button';
import { PopUp } from './PopUp';

const meta = {
  title: 'Messages/Pop-up',
  component: PopUp,
  args: {
    title: 'Cancel this request?',
    onClose: () => {},
    children: <p className="type-body-medium text-center text-text-subtle">You'll leave the queue, and anyone behind you moves up one place.</p>,
  },
  argTypes: {
    title: { description: 'The question, or what just happened.' },
    onClose: { description: 'Runs when people close it without answering.' },
    children: { description: 'A sentence or two, and the buttons.', control: false },
  },
  render: function Example(args) {
    const [open, setOpen] = useState(true);
    return (
      <div className="flex h-full flex-col">
        <Button variant="secondary" onClick={() => setOpen(true)}>
          Open the pop-up
        </Button>
        {open && (
          <PopUp {...args} onClose={() => setOpen(false)}>
            {args.children}
            <div className="flex w-full flex-col gap-150">
              <Button variant={args.confirmed ? 'primary' : 'secondary'} onClick={() => setOpen(false)}>{args.confirmed ? 'OK, got it' : 'Cancel request'}</Button>
              {!args.confirmed && (
                <Button variant="secondary" onClick={() => setOpen(false)}>
                  Keep request
                </Button>
              )}
            </div>
          </PopUp>
        )}
      </div>
    );
  },
  parameters: {
    layout: 'padded',
    docs: {
      story: { inline: false, height: '440px' },
      description: {
        component: 'For one question or one confirmation. It slides up from the bottom, over a dark layer.',
      },
    },
    notes: {
      figma: 'TT System / Pop-up',
      decisions: [
        {
          title: 'Closing never answers the question',
          date: 'Dec 30, 2026',
          text: 'People can close it with the dark area, the handle or the Escape key. Nothing happens to their request or their loan when they do.',
        },
        {
          title: 'A button instead of a slider',
          date: 'Jan 1, 2027',
          text: 'Cancelling had a checkbox and a slider. Together they were too much, so now there is a checkbox and a normal button. The slider is kept in Figma.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves between the handle and the buttons, and stays inside the pop-up.'],
        ['Escape', 'Closes it.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof PopUp>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Question: Story = {};
export const Confirmation: Story = {
  args: {
    title: 'Pickup complete',
    confirmed: true,
    children: <p className="type-body-medium text-center text-text-subtle">Return this loan by Dec 21, 2026, 2:30 pm.</p>,
  },
  parameters: { about: 'After Confirm pickup and Extend loan, with a green check.' },
};
