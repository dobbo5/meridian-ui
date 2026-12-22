import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';

import { MrdButton } from './button';

const meta: Meta<MrdButton> = {
  title: 'Actions/Button',
  component: MrdButton,
  decorators: [moduleMetadata({ imports: [MrdButton] })],
  argTypes: {
    severity: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'info', 'warn', 'danger', 'contrast'],
    },
    variant: { control: 'select', options: ['filled', 'outlined', 'text', 'link'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    iconPosition: { control: 'inline-radio', options: ['left', 'right'] },
    type: { control: 'inline-radio', options: ['button', 'submit', 'reset'] },
  },
  args: { label: 'Save changes', clicked: fn() },
};

export default meta;
type Story = StoryObj<MrdButton>;

export const Primary: Story = {};

export const Secondary: Story = { args: { severity: 'secondary', label: 'Cancel' } };

export const Danger: Story = { args: { severity: 'danger', label: 'Delete project' } };

export const Outlined: Story = { args: { variant: 'outlined' } };

export const Text: Story = { args: { variant: 'text' } };

export const Link: Story = { args: { variant: 'link', label: 'Read the guidelines' } };

export const WithIcon: Story = { args: { icon: 'pi pi-check' } };

export const IconOnly: Story = {
  args: { label: undefined, icon: 'pi pi-pencil', ariaLabel: 'Edit', rounded: true },
};

export const Loading: Story = { args: { loading: true } };

export const Disabled: Story = { args: { disabled: true } };

export const Severities: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div style="display: flex; flex-wrap: wrap; gap: 0.75rem">
        <mrd-button label="Primary" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Secondary" severity="secondary" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Success" severity="success" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Info" severity="info" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Warn" severity="warn" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Danger" severity="danger" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
        <mrd-button label="Contrast" severity="contrast" ${argsToTemplate(args, { include: ['size', 'variant'] })} />
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; align-items: center; gap: 0.75rem">
        <mrd-button label="Small" size="small" />
        <mrd-button label="Medium" />
        <mrd-button label="Large" size="large" />
      </div>
    `,
  }),
};
