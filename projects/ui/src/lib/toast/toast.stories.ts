import { Component, inject, input } from '@angular/core';
import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdButton } from '../button/button';
import { MrdToast } from './toast';
import { MrdToastService, type MrdToastSeverity } from './toast.service';

@Component({
  selector: 'story-toast-trigger',
  imports: [MrdButton],
  template: `<mrd-button label="Show toast" severity="secondary" (clicked)="show()" />`,
})
class ToastTrigger {
  readonly severity = input<MrdToastSeverity>('success');
  readonly summary = input('');
  readonly detail = input('');

  private readonly toasts = inject(MrdToastService);

  protected show(): void {
    this.toasts.show(this.severity(), this.summary(), { detail: this.detail() });
  }
}

type ToastArgs = MrdToast & { severity: MrdToastSeverity; summary: string; detail: string };

const meta: Meta<ToastArgs> = {
  title: 'Feedback/Toast',
  component: MrdToast,
  decorators: [moduleMetadata({ imports: [ToastTrigger] })],
  parameters: { docs: { story: { inline: false, iframeHeight: 200 } } },
  argTypes: {
    severity: { control: 'select', options: ['success', 'info', 'warn', 'error'] },
    position: {
      control: 'select',
      options: [
        'top-right',
        'top-left',
        'top-center',
        'bottom-right',
        'bottom-left',
        'bottom-center',
      ],
    },
  },
  args: {
    severity: 'success',
    summary: 'Shipment created',
    detail: 'SH-1066 leaves tomorrow at 08:00.',
    position: 'top-right',
  },
  render: (args) => ({
    props: args,
    template: `
      <mrd-toast [position]="position" />
      <story-toast-trigger [severity]="severity" [summary]="summary" [detail]="detail" />
    `,
  }),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Show toast' }));
  },
};

export default meta;
type Story = StoryObj<ToastArgs>;

export const Success: Story = {};

export const Info: Story = {
  args: { severity: 'info', summary: 'Export started', detail: 'We email you the file.' },
};

export const Warn: Story = {
  args: { severity: 'warn', summary: 'Session ends soon', detail: 'Save your work.' },
};

export const Error: Story = {
  args: {
    severity: 'error',
    summary: 'Shipment not saved',
    detail: 'The connection was lost. Try again.',
  },
};
