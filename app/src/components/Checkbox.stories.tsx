import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { Checkbox } from './Checkbox';

const meta = {
  title: 'Forms/Checkbox',
  component: Checkbox,
  args: { label: "I've read the rules and penalties", checked: false, onChange: () => {} },
  argTypes: {
    label: { description: 'The text beside the box. Selecting it checks the box too.', control: 'text' },
    checked: { description: 'Whether it is checked.' },
    onChange: { description: 'Runs when it is checked or unchecked.' },
  },
  render: function Example(args) {
    const [checked, setChecked] = useState(args.checked);
    return <Checkbox {...args} checked={checked} onChange={setChecked} />;
  },
  parameters: {
    docs: {
      description: {
        component:
          'For a yes or no answer, or for choosing one or more from a list. It is the same everywhere in the app.',
      },
    },
    notes: {
      figma: 'TT System / Checkbox with label',
      decisions: [
        {
          title: 'One style for every checkbox',
          date: 'Dec 29, 2026',
          text: 'The box is 16 px, with a 1.5 px outline in the same colour as its label. Earlier versions had an 18 px box and two kinds of labels. They were made the same for consistency.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves to the checkbox.'],
        ['Space', 'Checks or unchecks it.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Checked: Story = { args: { checked: true }, parameters: { about: 'The box takes the brand colour.' } };
export const Disabled: Story = {
  args: { disabled: true },
  parameters: {
    about:
      'On Rules and penalties and on the Loan agreement, until people scroll to the end of the page. It then stays active when they scroll back up.',
  },
};

export const InAList: Story = {
  name: 'In a list',
  render: () => {
    const Example = ({ label }: { label: string }) => {
      const [checked, setChecked] = useState(label === 'Cameras');
      return <Checkbox label={label} checked={checked} onChange={setChecked} />;
    };
    return (
      <div className="flex flex-col gap-100">
        {['Cameras', 'Tripods', 'Microphones'].map((label) => (
          <Example key={label} label={label} />
        ))}
      </div>
    );
  },
  parameters: { about: 'The items are 8 px apart.' },
};
