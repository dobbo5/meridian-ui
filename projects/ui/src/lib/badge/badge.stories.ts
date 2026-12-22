import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdBadge } from './badge';

const meta: Meta<MrdBadge> = {
  title: 'Data/Badge',
  component: MrdBadge,
  decorators: [moduleMetadata({ imports: [MrdBadge] })],
  argTypes: {
    severity: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast'],
    },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large', 'xlarge'] },
  },
  args: { value: 4 },
};

export default meta;
type Story = StoryObj<MrdBadge>;

export const Default: Story = {};

export const Dot: Story = { args: { value: undefined, severity: 'danger' } };

export const Severities: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 0.5rem">
        <mrd-badge value="1" />
        <mrd-badge value="2" severity="secondary" />
        <mrd-badge value="3" severity="success" />
        <mrd-badge value="4" severity="info" />
        <mrd-badge value="5" severity="warn" />
        <mrd-badge value="6" severity="danger" />
        <mrd-badge value="7" severity="contrast" />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 0.5rem">
        <mrd-badge value="8" size="small" />
        <mrd-badge value="8" />
        <mrd-badge value="8" size="large" />
        <mrd-badge value="8" size="xlarge" />
      </div>
    `,
  }),
};
