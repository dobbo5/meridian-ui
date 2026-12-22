import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdButton } from '../button/button';
import { MrdCard } from './card';

const meta: Meta<MrdCard> = {
  title: 'Layout/Card',
  component: MrdCard,
  decorators: [moduleMetadata({ imports: [MrdButton] })],
  args: { header: 'Rotterdam warehouse' },
  render: (args) => ({
    props: args,
    template: `
      <mrd-card style="max-width: 26rem" ${argsToTemplate(args)}>
        82% of the storage is in use. The next delivery needs 40 pallets.
      </mrd-card>
    `,
  }),
};

export default meta;
type Story = StoryObj<MrdCard>;

export const Default: Story = {};

export const WithSubheader: Story = { args: { subheader: 'Updated 5 minutes ago' } };

export const WithActions: Story = {
  args: { subheader: 'Updated 5 minutes ago' },
  render: (args) => ({
    props: args,
    template: `
      <mrd-card style="max-width: 26rem" ${argsToTemplate(args)}>
        82% of the storage is in use. The next delivery needs 40 pallets.
        <ng-container ngProjectAs="[mrdCardFooter]">
          <mrd-button label="View stock" severity="secondary" />
          <mrd-button label="Book space" />
        </ng-container>
      </mrd-card>
    `,
  }),
};

export const ContentOnly: Story = { args: { header: undefined } };
