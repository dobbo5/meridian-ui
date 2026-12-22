import type { Meta, StoryObj } from '@storybook/angular';

import { MrdCheckbox } from './checkbox';

const meta: Meta<MrdCheckbox> = {
  title: 'Forms/Checkbox',
  component: MrdCheckbox,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
  args: { label: 'Send me a weekly summary', value: false },
};

export default meta;
type Story = StoryObj<MrdCheckbox>;

export const Unchecked: Story = {};

export const Checked: Story = { args: { value: true } };

export const Indeterminate: Story = { args: { indeterminate: true, label: 'All sites' } };

export const Invalid: Story = { args: { invalid: true, label: 'I accept the terms of use' } };

export const Disabled: Story = { args: { disabled: true, value: true } };

export const Small: Story = { args: { size: 'small', value: true } };

export const Large: Story = { args: { size: 'large', value: true } };
