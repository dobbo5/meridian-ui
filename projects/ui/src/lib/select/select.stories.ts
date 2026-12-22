import type { Meta, StoryObj } from '@storybook/angular';

import { MrdSelect } from './select';

const meta: Meta<MrdSelect> = {
  title: 'Forms/Select',
  component: MrdSelect,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    variant: { control: 'inline-radio', options: ['outlined', 'filled'] },
  },
  args: {
    label: 'Cost centre',
    options: [
      { label: 'Operations', value: 'operations' },
      { label: 'Logistics', value: 'logistics' },
      { label: 'Research', value: 'research' },
      { label: 'Archived', value: 'archived', disabled: true },
    ],
  },
};

export default meta;
type Story = StoryObj<MrdSelect>;

export const Default: Story = {};

export const WithValue: Story = { args: { value: 'logistics', clearable: true } };

export const WithFilter: Story = { args: { filter: true } };

export const Filled: Story = { args: { variant: 'filled' } };

export const Invalid: Story = {
  args: { invalid: true, required: true, error: 'Choose a cost centre.' },
};

export const Loading: Story = { args: { loading: true, placeholder: 'Loading cost centres' } };

export const Disabled: Story = { args: { disabled: true, value: 'operations' } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };
