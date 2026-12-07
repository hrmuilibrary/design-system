import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Info, MoreHorizontal } from 'lucide-react';
import { SelectV2 } from './SelectV2';
import { Tooltip } from '../Tooltip';
import { Modal } from '../Modal';
import { DropdownMenu, DropdownTrigger, DropdownContent, DropdownItem } from '../DropdownMenu';
import type { SelectV2BaseProps, SelectV2Option } from './SelectV2.types';
import type { OptionValue } from '../../types';

const fruitOptions: SelectV2Option[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'cherry', label: 'Cherry' },
  { value: 'durian', label: 'Durian (disabled)', disabled: true },
  { value: 'elderberry', label: 'Elderberry' },
];

const groupedFruitOptions: SelectV2Option[] = [
  { value: 'banana', label: 'Banana' },
  { value: 'apple', label: 'Apple', group: 'Pome' },
  { value: 'pear', label: 'Pear', group: 'Pome' },
  { value: 'cherry', label: 'Cherry', group: 'Stone' },
  { value: 'peach', label: 'Peach', group: 'Stone' },
];

const peopleOptions: SelectV2Option[] = [
  { value: 'ada', label: 'Ada Lovelace', description: 'Engineering · London' },
  { value: 'grace', label: 'Grace Hopper', description: 'Engineering · Remote' },
  { value: 'alan', label: 'Alan Turing', description: 'Research · Cambridge' },
  { value: 'margaret', label: 'Margaret Hamilton', description: 'Engineering · Boston' },
  {
    value: 'katherine',
    label: 'Katherine Johnson',
    description: 'Data Science · Remote (disabled)',
    disabled: true,
  },
];

const employeeOptions: SelectV2Option[] = [
  { value: 1, label: 'Abel Macejkovic Emmerich', description: 'CEO' },
  { value: 2, label: 'Abraham Avetik Mkrtchyan', description: 'Product Manager' },
  { value: 3, label: 'Adam Robert Keller', description: 'Junior Specialist' },
  { value: 4, label: 'Ani Aram Muradyan', description: 'Senior Product Designer' },
  { value: 5, label: 'Emma Abel Hartmann', description: 'Business Analyst' },
  { value: 6, label: 'Gohar Davit Gevorgyan', description: 'Senior Frontend Developer' },
  { value: 7, label: 'Lilit Aram Arzumanyan', description: 'Frontend Developer' },
  { value: 8, label: 'Sona Karen Arshakyan', description: 'C# Back-end Developer' },
  { value: 9, label: 'Sheridan Paul Goodwin', description: 'Advisor' },
  { value: 10, label: 'Mary Anne Keller', description: 'HR Partner' },
  { value: 11, label: 'Hakob Hakobyan', description: 'QA Engineer' },
  { value: 12, label: 'Aram Hakobyan', description: 'DevOps Engineer' },
];

const multiWordSearchHelperText =
  'Try "Abel Emm", "keller adam", "aram" or "Hakob Hakobyan" — every word must match its own word, in any order.';

const bigOptions: SelectV2Option[] = Array.from({ length: 5000 }, (_, i) => ({
  value: i,
  label: `Option #${i + 1}`,
}));

function fakeSearch(all: SelectV2Option[], query: string): Promise<SelectV2Option[]> {
  const q = query.trim().toLowerCase();
  const matches = q
    ? all.filter((o) =>
        (typeof o.label === 'string' ? o.label : String(o.value)).toLowerCase().includes(q),
      )
    : all;
  return new Promise((resolve) => setTimeout(() => resolve(matches), 600));
}

const meta = {
  title: 'Components/SelectV2',
  component: SelectV2,
  // Docs page is authored by hand in SelectV2.docs.mdx instead of the
  // `autodocs` tag, per the architecture's Component.docs.mdx convention.
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    locale: {
      control: 'select',
      options: ['en-US', 'ru-RU', 'hy-AM'],
    },
  },
  args: {
    options: fruitOptions,
    placeholder: 'Select a fruit…',
    size: 'md',
    disabled: false,
    error: false,
    required: false,
    loading: false,
    clearable: false,
    searchable: true,
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SelectV2>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('apple');
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
};

export const WithLabel: Story = {
  render: (args: SelectV2BaseProps) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit' },
};

export const WithHelperText: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', helperText: 'Pick the one you like best.' },
};

export const WithError: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', error: true, errorText: 'This field is required.' },
};

export const Required: Story = {
  render: (args: SelectV2BaseProps) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Required', required: true },
};

export const Disabled: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('banana');
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', disabled: true },
};

export const Loading: Story = {
  args: { label: 'Favorite fruit', loading: true },
};

export const Clearable: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('cherry');
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', clearable: true },
};

export const Grouped: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', options: groupedFruitOptions },
};

export const WithDescriptions: Story = {
  name: 'Per-option descriptions',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Reviewer', options: peopleOptions, placeholder: 'Choose a reviewer…' },
};

export const MultiWordSearch: Story = {
  name: 'Search by multiple words',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: {
    label: 'Employee',
    options: employeeOptions,
    placeholder: 'Search by name…',
    helperText: multiWordSearchHelperText,
    clearable: true,
  },
};

export const MultiWordSearchMulti: Story = {
  name: 'Search by multiple words (isMulti)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue[]>([]);
      return <SelectV2 {...args} isMulti value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: {
    label: 'Employees',
    options: employeeOptions,
    placeholder: 'Search by name…',
    helperText: multiWordSearchHelperText,
  },
};

export const WithOptionActions: Story = {
  name: 'Per-option actions',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('ceo');
      const options: SelectV2Option[] = ['ceo', 'board'].map((v) => ({
        value: v,
        label: v === 'ceo' ? 'Chairman of MB /CEO' : 'Chairman of the board',
        actions: (
          <DropdownMenu>
            <DropdownTrigger>
              <button
                type="button"
                aria-label="Position actions"
                className="rounded-md p-1 text-fg-secondary hover:bg-bg-container hover:text-fg-default"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </DropdownTrigger>
            <DropdownContent align="end" autoFocusFirstItem={false}>
              <DropdownItem>Make position primary</DropdownItem>
              <DropdownItem>Detach from Position</DropdownItem>
            </DropdownContent>
          </DropdownMenu>
        ),
      }));
      return <SelectV2 {...args} options={options} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Position', options: [] },
};

export const WithLabelAddons: Story = {
  name: 'With label addons',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: {
    label: 'Favorite fruit',
    labelAddons: (
      <Tooltip content="This affects the suggestions on your dashboard.">
        <button
          type="button"
          aria-label="More info"
          className="text-fg-tertiary hover:text-fg-default"
        >
          <Info className="h-3.5 w-3.5" />
        </button>
      </Tooltip>
    ),
  },
};

export const MultiSelectStory: Story = {
  name: 'Multi-select (isMulti)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue[]>(['design']);
      return (
        <SelectV2
          {...args}
          isMulti
          options={[
            { value: 'design', label: 'Design' },
            { value: 'engineering', label: 'Engineering' },
            { value: 'product', label: 'Product' },
            { value: 'marketing', label: 'Marketing' },
            { value: 'sales', label: 'Sales (disabled)', disabled: true },
          ]}
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Teams', placeholder: 'Select teams…' },
};

export const Localized: Story = {
  name: 'Localized (locale)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue[]>(['design']);
      return (
        <SelectV2
          {...args}
          isMulti
          creatable
          onCreateOption={() => {}}
          options={[
            { value: 'design', label: 'Design' },
            { value: 'engineering', label: 'Engineering' },
            { value: 'product', label: 'Product' },
          ]}
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Teams', locale: 'hy-AM', placeholder: undefined },
};

export const SingleLineStory: Story = {
  name: 'Multi-select, single line (singleLine)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue[]>([
        'design',
        'engineering',
        'product',
        'marketing',
        'sales',
      ]);
      return (
        <SelectV2
          {...args}
          isMulti
          singleLine
          options={[
            { value: 'design', label: 'Design' },
            { value: 'engineering', label: 'Engineering' },
            { value: 'product', label: 'Product' },
            { value: 'marketing', label: 'Marketing' },
            { value: 'sales', label: 'Sales' },
            { value: 'customer-success', label: 'Customer Success' },
            { value: 'legal', label: 'Legal' },
          ]}
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Teams', placeholder: 'Select teams…' },
};

export const SaveSelection: Story = {
  name: 'Save selection (storageKey)',
  render: (args) => (
    <SelectV2
      {...args}
      isMulti
      options={[
        { value: 'design', label: 'Design' },
        { value: 'engineering', label: 'Engineering' },
        { value: 'product', label: 'Product' },
        { value: 'marketing', label: 'Marketing' },
      ]}
      defaultValue={['design']}
    />
  ),
  args: {
    label: 'Teams',
    placeholder: 'Select teams…',
    storageKey: 'storybook-select-v2-teams',
  },
};

export const Async: Story = {
  name: 'Async (loadOptions)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return (
        <SelectV2
          {...args}
          options={[]}
          loadOptions={(input) => fakeSearch(peopleOptions, input)}
          defaultOptions
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Reviewer', placeholder: 'Search people…' },
};

export const Creatable: Story = {
  name: 'Creatable',
  render: (args) => {
    function Controlled() {
      const [options, setOptions] = useState(fruitOptions);
      const [value, setValue] = useState<OptionValue | undefined>();
      return (
        <SelectV2
          {...args}
          options={options}
          creatable
          onCreateOption={(text) => setOptions((prev) => [...prev, { value: text, label: text }])}
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', placeholder: 'Select or type a fruit…' },
};

export const AsyncCreatableStory: Story = {
  name: 'Async + creatable (composed)',
  render: (args) => {
    function Controlled() {
      const [known, setKnown] = useState(peopleOptions);
      const [value, setValue] = useState<OptionValue | undefined>();
      return (
        <SelectV2
          {...args}
          options={[]}
          loadOptions={(input) => fakeSearch(known, input)}
          defaultOptions
          creatable
          onCreateOption={(text) => setKnown((prev) => [...prev, { value: text, label: text }])}
          value={value}
          onChange={setValue}
        />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Reviewer', placeholder: 'Search or add someone…' },
};

export const Virtualized: Story = {
  name: 'Virtualized (5,000 options)',
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>();
      return (
        <SelectV2 {...args} options={bigOptions} virtualized value={value} onChange={setValue} />
      );
    }
    return <Controlled />;
  },
  args: { label: 'Pick one of 5,000', placeholder: 'Search…' },
};

export const OpensUpward: Story = {
  name: "menuPlacement='top'",
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('banana');
      return <SelectV2 {...args} value={value} onChange={setValue} />;
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', menuPlacement: 'top' },
  decorators: [
    (Story) => (
      <div className="flex h-40 w-80 items-end">
        <Story />
      </div>
    ),
  ],
};

const SIZES = ['sm', 'md', 'lg'] as const;

export const AllSizes: Story = {
  render: (args) => {
    function Controlled() {
      const [value, setValue] = useState<OptionValue | undefined>('apple');
      return (
        <div className="flex flex-col gap-4">
          {SIZES.map((size) => (
            <SelectV2
              key={size}
              {...args}
              size={size}
              value={value}
              onChange={setValue}
              label={size}
            />
          ))}
        </div>
      );
    }
    return <Controlled />;
  },
};

export const InsideModal: Story = {
  name: 'Inside a Modal (menu portals to body)',
  render: (args) => {
    function Controlled() {
      const [open, setOpen] = useState(true);
      const [value, setValue] = useState<OptionValue | undefined>();
      return (
        <>
          <button type="button" onClick={() => setOpen(true)}>
            Open modal
          </button>
          <Modal open={open} onClose={() => setOpen(false)} title="Select in a modal">
            <div className="max-h-48 overflow-auto">
              <SelectV2 {...args} value={value} onChange={setValue} />
              <div className="h-64" />
            </div>
          </Modal>
        </>
      );
    }
    return <Controlled />;
  },
  args: { label: 'Favorite fruit', options: fruitOptions },
};
