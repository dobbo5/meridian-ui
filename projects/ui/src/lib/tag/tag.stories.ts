import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdTag } from './tag';

const meta: Meta<MrdTag> = {
  title: 'Data/Tag',
  component: MrdTag,
  decorators: [moduleMetadata({ imports: [MrdTag] })],
  argTypes: {
    severity: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast'],
    },
  },
  args: { value: 'In transit' },
};

export default meta;
type Story = StoryObj<MrdTag>;

export const Primary: Story = {};

export const Success: Story = { args: { severity: 'success', value: 'Delivered' } };

export const Warn: Story = { args: { severity: 'warn', value: 'Delayed' } };

export const Danger: Story = { args: { severity: 'danger', value: 'Lost' } };

export const WithIcon: Story = {
  args: { severity: 'success', value: 'Delivered', icon: 'pi pi-check' },
};

export const Rounded: Story = { args: { rounded: true } };

export const Severities: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.5rem">
        <mrd-tag value="Primary" />
        <mrd-tag value="Secondary" severity="secondary" />
        <mrd-tag value="Success" severity="success" />
        <mrd-tag value="Info" severity="info" />
        <mrd-tag value="Warn" severity="warn" />
        <mrd-tag value="Danger" severity="danger" />
        <mrd-tag value="Contrast" severity="contrast" />
      </div>
    `,
  }),
};
