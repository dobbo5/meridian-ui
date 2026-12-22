import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdButton } from '../button/button';
import { MrdInputText } from '../input-text/input-text';
import { MrdDialog, MrdDialogFooter } from './dialog';

const meta: Meta<MrdDialog> = {
  title: 'Feedback/Dialog',
  component: MrdDialog,
  decorators: [moduleMetadata({ imports: [MrdButton, MrdDialogFooter, MrdInputText] })],
  parameters: { docs: { story: { inline: false, iframeHeight: 360 } } },
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
  args: { header: 'Archive this project?', size: 'small', visible: true },
  render: ({ visible, ...args }) => ({
    props: { ...args, visible },
    template: `
      <mrd-button label="Open dialog" (clicked)="visible = true" />
      <mrd-dialog [(visible)]="visible" ${argsToTemplate(args)}>
        The team keeps read access. You can restore it for 30 days.
        <div mrdDialogFooter style="display: flex; gap: 0.5rem">
          <mrd-button label="Cancel" severity="secondary" (clicked)="visible = false" />
          <mrd-button label="Archive" (clicked)="visible = false" />
        </div>
      </mrd-dialog>
    `,
  }),
};

export default meta;
type Story = StoryObj<MrdDialog>;

export const Confirmation: Story = {};

export const Destructive: Story = {
  args: { header: 'Delete this project?', closable: false },
  render: ({ visible, ...args }) => ({
    props: { ...args, visible },
    template: `
      <mrd-button label="Open dialog" (clicked)="visible = true" />
      <mrd-dialog [(visible)]="visible" ${argsToTemplate(args)}>
        Its files are erased for everyone. This cannot be undone.
        <div mrdDialogFooter style="display: flex; gap: 0.5rem">
          <mrd-button label="Cancel" severity="secondary" (clicked)="visible = false" />
          <mrd-button label="Delete" severity="danger" (clicked)="visible = false" />
        </div>
      </mrd-dialog>
    `,
  }),
};

export const WithForm: Story = {
  args: { header: 'Invite a teammate', size: 'medium' },
  render: ({ visible, ...args }) => ({
    props: { ...args, visible },
    template: `
      <mrd-button label="Open dialog" (clicked)="visible = true" />
      <mrd-dialog [(visible)]="visible" ${argsToTemplate(args)}>
        <mrd-input-text label="Work email" type="email" required />
        <div mrdDialogFooter style="display: flex; gap: 0.5rem">
          <mrd-button label="Cancel" severity="secondary" (clicked)="visible = false" />
          <mrd-button label="Send invite" (clicked)="visible = false" />
        </div>
      </mrd-dialog>
    `,
  }),
};

export const WithoutFooter: Story = {
  args: { header: 'Keyboard shortcuts', dismissableMask: true },
  render: ({ visible, ...args }) => ({
    props: { ...args, visible },
    template: `
      <mrd-button label="Open dialog" (clicked)="visible = true" />
      <mrd-dialog [(visible)]="visible" ${argsToTemplate(args)}>
        Press / to search and N to create a shipment.
      </mrd-dialog>
    `,
  }),
};
