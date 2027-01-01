import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { TextArea } from './Fields';

const meta = {
  title: 'Forms/Text box',
  component: TextArea,
  args: {
    label: 'Description',
    placeholder: 'Tell us what happened and when you noticed it.',
    value: '',
    required: true,
    onChange: () => {},
  },
  argTypes: {
    label: { description: 'Says what to write.' },
    placeholder: { description: 'A hint about what helps. It disappears when people type.' },
    value: { description: 'The text in the box.', control: false },
    onChange: { description: 'Runs when the text changes.' },
  },
  render: function Example(args) {
    const [value, setValue] = useState(args.value);
    return <TextArea {...args} value={value} onChange={setValue} />;
  },
  parameters: {
    docs: { description: { component: 'For a longer answer, in people’s own words. It is used on Report a problem.' } },
    notes: {
      figma: 'TT System / Field',
      decisions: [
        {
          title: 'The asterisk is 1 px from the label',
          date: 'Jan 1, 2027',
          text: 'This is the one exception to the spacing scale. It was chosen by eye, after comparing 0, 1, 2 and 4 px.',
        },
      ],
      keyboard: [['Tab', 'Moves to the box, and then to the next field.']],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof TextArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Filled: Story = {
  args: { value: 'The screen turns off after a few minutes. I noticed it on the first day.' },
  parameters: { about: 'The text has the same size as every field and description in the app.' },
};
