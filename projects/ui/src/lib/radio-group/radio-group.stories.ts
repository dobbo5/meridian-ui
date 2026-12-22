import type { Meta, StoryObj } from '@storybook/angular';

import { MrdRadioGroup } from './radio-group';

const meta: Meta<MrdRadioGroup> = {
  title: 'Forms/Radio Group',
  component: MrdRadioGroup,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
  },
  args: {
    label: 'Delivery speed',
    value: 'standard',
    options: [
      { label: 'Standard', value: 'standard' },
      { label: 'Express', value: 'express' },
      { label: 'Same day', value: 'same-day' },
    ],
  },
};

export default meta;
type Story = StoryObj<MrdRadioGroup>;

export const Vertical: Story = {};

export const Horizontal: Story = { args: { orientation: 'horizontal' } };

export const WithDisabledOption: Story = {
  args: {
    options: [
      { label: 'Standard', value: 'standard' },
      { label: 'Express', value: 'express' },
      { label: 'Same day', value: 'same-day', disabled: true },
    ],
  },
};

export const Invalid: Story = { args: { invalid: true, value: null } };

export const Disabled: Story = { args: { disabled: true } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };
