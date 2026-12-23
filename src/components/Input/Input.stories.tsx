import type { Meta, StoryObj } from '@storybook/react-vite';
import { Info, Mail, Search } from 'lucide-react';
import { useState } from 'react';
import * as yup from 'yup';
import { Input } from './Input';
import { FormContainer } from '../FormContainer';
import { FormField } from '../FormField';
import { isMaskEmpty } from '../../lib/mask';
import { Tooltip } from '../Tooltip';

const meta = {
  title: 'Components/Input',
  component: Input,
  // Docs page is authored by hand in Input.docs.mdx instead of the
  // `autodocs` tag, per the architecture's Component.docs.mdx convention.
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['lg', 'md', 'sm'],
    },
  },
  args: {
    placeholder: 'Enter a value',
    size: 'md',
    disabled: false,
    required: false,
    error: false,
  },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const WithLabel: Story = {
  args: { label: 'Email address' },
};

export const Required: Story = {
  args: { label: 'Email address', required: true },
};

export const WithHelperText: Story = {
  args: {
    label: 'Email address',
    helperText: "We'll never share your email.",
  },
};

export const WithError: Story = {
  args: {
    label: 'Email address',
    error: true,
    errorText: 'Please enter a valid email address.',
    defaultValue: 'not-an-email',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Email address',
    disabled: true,
    defaultValue: 'disabled@example.com',
  },
};

export const WithLeftIcon: Story = {
  args: {
    label: 'Search',
    leftIcon: <Search className="h-4 w-4" />,
    placeholder: 'Search...',
  },
};

export const WithRightIcon: Story = {
  args: {
    label: 'Email address',
    rightIcon: <Mail className="h-4 w-4" />,
  },
};

export const WithAddons: Story = {
  args: {
    label: 'Website',
    leftAddon: 'https://',
    rightAddon: '.com',
    placeholder: 'example',
  },
};

export const WithLabelAddons: Story = {
  name: 'With label addons',
  args: {
    label: 'API key',
    labelAddons: (
      <Tooltip content="Found in Settings → Developer → API keys.">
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

export const CustomClassName: Story = {
  name: 'Overriding classes via className',
  args: {
    label: 'Email address',
    className: 'text-fg-brand',
  },
};

const SIZES = ['sm', 'md', 'lg'] as const;

export const AllSizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-4">
      {SIZES.map((size) => (
        <Input key={size} {...args} size={size} label={`Size: ${size}`} />
      ))}
    </div>
  ),
};

const MaskTime = (args: React.ComponentProps<typeof Input>) => {
  const [value, setValue] = useState('');
  return (
    <Input
      {...args}
      value={value}
      onChange={(e) => setValue(e.target.value)}
      helperText={`value: "${value || '(empty)'}"`}
    />
  );
};

export const MaskTime_: Story = {
  name: 'Mask – time (99h 99m)',
  args: { mask: '99h 99m', maskChar: '_', label: 'Working time', placeholder: undefined },
  render: (args) => <MaskTime {...args} />,
};

export const MaskPhone: Story = {
  name: 'Mask – phone',
  args: {
    mask: '(999) 999-9999',
    maskChar: null,
    label: 'Phone',
    maskPlaceholder: '(555) 555-5555',
  },
  render: (args) => <MaskTime {...args} />,
};

export const MaskWithError: Story = {
  name: 'Mask + error',
  args: {
    mask: '99h 99m',
    maskChar: '_',
    label: 'Working time',
    errorText: 'Working time is required.',
  },
  render: (args) => <MaskTime {...args} helperText={undefined} />,
};

export const MaskDisabled: Story = {
  name: 'Mask + disabled',
  args: { mask: '99h 99m', maskChar: '_', label: 'Working time', disabled: true, value: '08h 30m' },
};

const maskSchema = yup.object({
  workingTime: yup
    .string()
    .test('filled', 'Working time is required', (v) => !isMaskEmpty(v, '99h 99m'))
    .test('complete', 'Enter hours and minutes', (v) => !v || !v.includes('_')),
});

export const MaskInFormField: Story = {
  name: 'Mask in react-hook-form FormField',
  render: () => (
    <FormContainer
      validationSchema={maskSchema}
      defaultValues={{ workingTime: '' }}
      onSubmit={() => {}}
      buttons={[{ children: 'Submit', type: 'submit', variant: 'primary' }]}
      mode="onSubmit"
    >
      <FormField
        name="workingTime"
        render={(props) => <Input {...props} mask="99h 99m" maskChar="_" label="Working time" />}
      />
    </FormContainer>
  ),
};
