import type { Meta, StoryObj } from '@storybook/angular';

import { MrdInputText } from './input-text';

const meta: Meta<MrdInputText> = {
  title: 'Forms/Input Text',
  component: MrdInputText,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    variant: { control: 'inline-radio', options: ['outlined', 'filled'] },
    type: { control: 'select', options: ['text', 'email', 'password', 'search', 'tel', 'url'] },
  },
  args: { label: 'Work email', type: 'email', placeholder: 'name@company.com' },
};

export default meta;
type Story = StoryObj<MrdInputText>;

export const Default: Story = {};

export const WithHint: Story = { args: { hint: 'We send the invoices to this address.' } };

export const Required: Story = { args: { required: true } };

export const Filled: Story = { args: { variant: 'filled' } };

export const Invalid: Story = {
  args: { invalid: true, value: 'billing@', error: 'Enter a complete email address.' },
};

export const Disabled: Story = { args: { disabled: true, value: 'billing@company.com' } };

export const ReadOnly: Story = { args: { readonly: true, value: 'billing@company.com' } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };
