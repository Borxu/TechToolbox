import type { Meta, StoryObj } from '@storybook/react-vite';
import type { PageNotes } from '../docs/ComponentPage';
import { ListAction } from './Cards';

const meta = {
  title: 'Actions/List action',
  component: ListAction,
  args: { label: 'Mark all as read', disabled: false, onSelect: () => {} },
  argTypes: {
    label: { description: 'The action.' },
    disabled: { description: 'When there is nothing to act on.' },
    onSelect: { description: 'Runs the action.' },
  },
  parameters: {
    edgeToEdge: true,
    docs: {
      description: {
        component: 'One action for a whole list, right under the top bar. It is used for Mark all as read.',
      },
    },
    notes: {
      figma: 'TT System / List action',
      decisions: [
        {
          title: 'Disabled, never hidden',
          date: 'Dec 30, 2026',
          text: 'Hiding it when everything is read was turned down. A command that comes and goes confuses people. A disabled one tells them that it exists and will work when there is something to mark, like Cut and Copy in an Edit menu.',
        },
        {
          title: 'Below the red bar',
          date: 'Dec 30, 2026',
          text: 'It was in the red bar first, where the disabled text was almost impossible to read. On white it is clear.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof ListAction>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disabled: Story = { args: { disabled: true }, parameters: { about: 'When everything is read.' } };
