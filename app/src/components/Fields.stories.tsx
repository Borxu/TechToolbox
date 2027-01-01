import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { DropDown } from './Fields';

const options = ['Missing part', 'Damaged', 'Not working as expected', 'Other'];

const meta = {
  title: 'Forms/Drop-down',
  component: DropDown,
  args: { label: 'What happened', options, required: true, onChange: () => {} },
  argTypes: {
    label: { description: 'Says what to choose. It lines up with the text inside the field.' },
    options: { description: 'The list of choices.' },
    value: { description: 'The chosen option.', control: false },
    onChange: { description: 'Runs when an option is chosen.' },
  },
  render: function Example(args) {
    const [value, setValue] = useState(args.value);
    return (
      <div className="min-h-[220px]">
        <DropDown {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  parameters: {
    docs: { description: { component: 'For choosing one option from a short list. It is used on Report a problem.' } },
    notes: {
      figma: 'TT System / Field',
      decisions: [
        {
          title: 'No error messages',
          date: 'Dec 30, 2026',
          text: 'The form prevents the error instead of explaining it: Submit is disabled until all the required fields are filled in. Claude drafted an error state, and it was left out.',
        },
        {
          title: 'A light outline',
          date: 'Dec 31, 2026',
          text: 'The outline is below the contrast of 3 that the accessibility guidelines ask for. It is a conscious decision, so that every outline in the app is the same and none overshadows the content.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves to the field.'],
        ['Arrow down or up', 'Opens the list, and moves through the options.'],
        ['Enter or Space', 'Chooses the option.'],
        ['Escape', 'Closes the list without choosing.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof DropDown>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = {
  args: { value: 'Damaged' },
  parameters: { about: 'The chosen option is in the main text colour.' },
};
