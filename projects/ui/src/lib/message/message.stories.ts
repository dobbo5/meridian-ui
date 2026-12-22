import { argsToTemplate, type Meta, type StoryObj } from '@storybook/angular';
import { fn } from 'storybook/test';

import { MrdMessage } from './message';

type MessageArgs = MrdMessage & { content: string };

const meta: Meta<MessageArgs> = {
  title: 'Feedback/Message',
  component: MrdMessage,
  argTypes: {
    severity: {
      control: 'select',
      options: ['info', 'success', 'warn', 'error', 'secondary', 'contrast'],
    },
    variant: { control: 'inline-radio', options: ['filled', 'outlined', 'simple'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
  args: {
    content: 'Your contract renews on 1 March.',
    icon: 'pi pi-info-circle',
    closed: fn(),
  },
  render: ({ content, ...args }) => ({
    props: { ...args, content },
    template: `<mrd-message ${argsToTemplate(args)}>{{ content }}</mrd-message>`,
  }),
};

export default meta;
type Story = StoryObj<MessageArgs>;

export const Info: Story = {};

export const Success: Story = {
  args: { severity: 'success', icon: 'pi pi-check-circle', content: 'The invoice is paid.' },
};

export const Warn: Story = {
  args: {
    severity: 'warn',
    icon: 'pi pi-exclamation-triangle',
    content: 'Two shipments are missing a customs number.',
  },
};

export const Error: Story = {
  args: {
    severity: 'error',
    icon: 'pi pi-times-circle',
    content: 'The payment was refused. Try another card.',
  },
};

export const Outlined: Story = { args: { variant: 'outlined' } };

export const Simple: Story = { args: { variant: 'simple', size: 'small' } };

export const Closable: Story = { args: { closable: true } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };
