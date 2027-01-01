import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import type { PageNotes } from '../docs/ComponentPage';
import { SearchAndFilter } from './SearchAndFilter';

const meta = {
  title: 'Forms/Search and filter',
  component: SearchAndFilter,
  args: { search: '', filtersOn: false, scrolled: false, onSearch: () => {}, onFilter: () => {} },
  argTypes: {
    search: { description: 'The text in the field.', control: false },
    onSearch: { description: 'Runs when the text changes.' },
    onFilter: { description: 'Opens the filters.' },
  },
  render: function Example(args) {
    const [search, setSearch] = useState(args.search);
    return <SearchAndFilter {...args} search={search} onSearch={setSearch} />;
  },
  parameters: {
    edgeToEdge: true,
    docs: { description: { component: 'For finding an item on Home. It stays at the top while the list scrolls.' } },
    notes: {
      figma: 'TT System / Search and filter',
      decisions: [
        {
          title: 'A line only while scrolling',
          date: 'Dec 30, 2026',
          text: 'At the top of the list there is no line under the field, because Home looks calmer without it. It appears as soon as the list scrolls behind the field.',
        },
        {
          title: 'A thinner search icon',
          date: 'Dec 30, 2026',
          text: 'The icon looked darker than the text beside it, although the colour was the same. Its line was thicker than the letters. It went from 1.75 to 1.5 px.',
        },
      ],
    } satisfies PageNotes,
  },
} satisfies Meta<typeof SearchAndFilter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithText: Story = {
  name: 'With text',
  args: { search: 'canon' },
  parameters: { about: 'An X shows when there is text. Selecting it clears the field and keeps the keyboard open.' },
};
export const FilterOn: Story = {
  name: 'Filter on',
  args: { filtersOn: true },
  parameters: {
    about: 'The button is in the brand colour while a filter is on, so nobody wonders why items are missing.',
  },
};
export const Scrolled: Story = {
  args: { scrolled: true },
  parameters: { about: 'A light line separates it from the list.' },
};
