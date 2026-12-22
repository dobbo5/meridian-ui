import type { Meta, StoryObj } from '@storybook/angular';

import { MrdToggleSwitch } from './toggle-switch';

const meta: Meta<MrdToggleSwitch> = {
  title: 'Forms/Toggle Switch',
  component: MrdToggleSwitch,
  args: { label: 'Email notifications', value: false },
};

export default meta;
type Story = StoryObj<MrdToggleSwitch>;

export const Off: Story = {};

export const On: Story = { args: { value: true } };

export const Invalid: Story = { args: { invalid: true } };

export const Disabled: Story = { args: { disabled: true } };

export const DisabledOn: Story = { args: { disabled: true, value: true } };
