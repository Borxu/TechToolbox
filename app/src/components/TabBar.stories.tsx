import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { TabBar } from './TabBar';

const meta = {
  title: 'Navigation/Tab bar',
  component: TabBar,
  args: { selected: 'home', counts: { ready: 1, active: 2 }, onSelect: () => {} },
  argTypes: {
    selected: {
      description: 'The tab people are on.',
      control: 'radio',
      options: ['home', 'requested', 'ready', 'active'],
    },
    onSelect: { description: 'Runs when a tab is selected.' },
  },
  render: function Example(args) {
    const [selected, setSelected] = useState(args.selected);
    return <TabBar {...args} selected={selected} onSelect={setSelected} />;
  },
  parameters: {
    edgeToEdge: true,
    docs: {
      description: {
        component:
          'The four main parts of the app. They follow the path of an item: find it on Home, request it, pick it up when it is ready, and return it from Active.',
      },
    },
    notes: {
      figma: 'TT System / Tab bar',
      decisions: [
        {
          title: 'A weight of 550 for the labels',
          date: 'Dec 27, 2026',
          text: 'The labels sit between Medium and Semi Bold. A little lighter than before, they keep the attention on the icons.',
        },
        {
          title: 'Each tab in its own column',
          date: 'Dec 26, 2026',
          text: 'The tabs follow the four columns of the layout, and the line under the selected tab is as wide as its column.',
        },
      ],
      keyboard: [
        ['Tab', 'Moves from tab to tab.'],
        ['Enter or Space', 'Opens the tab.'],
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof TabBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const NothingWaiting: Story = {
  name: 'Nothing waiting',
  args: { counts: {} },
  parameters: { about: 'A count shows only when a tab has items.' },
};
