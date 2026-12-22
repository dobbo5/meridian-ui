import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdTab, MrdTabs } from './tabs';

const meta: Meta<MrdTabs> = {
  title: 'Layout/Tabs',
  component: MrdTabs,
  decorators: [moduleMetadata({ imports: [MrdTab] })],
  args: { value: 'details' },
  render: (args) => ({
    props: args,
    template: `
      <mrd-tabs ${argsToTemplate(args)}>
        <ng-template mrdTab="details" label="Details">Shipped from Rotterdam on 4 May.</ng-template>
        <ng-template mrdTab="documents" label="Documents">Three documents are attached.</ng-template>
        <ng-template mrdTab="history" label="History">Created by the import job.</ng-template>
      </mrd-tabs>
    `,
  }),
};

export default meta;
type Story = StoryObj<MrdTabs>;

export const Default: Story = {};

export const WithIcons: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mrd-tabs ${argsToTemplate(args)}>
        <ng-template mrdTab="details" label="Details" icon="pi pi-box">Shipped from Rotterdam on 4 May.</ng-template>
        <ng-template mrdTab="documents" label="Documents" icon="pi pi-file">Three documents are attached.</ng-template>
        <ng-template mrdTab="history" label="History" icon="pi pi-history">Created by the import job.</ng-template>
      </mrd-tabs>
    `,
  }),
};

export const WithDisabledTab: Story = {
  render: (args) => ({
    props: args,
    template: `
      <mrd-tabs ${argsToTemplate(args)}>
        <ng-template mrdTab="details" label="Details">Shipped from Rotterdam on 4 May.</ng-template>
        <ng-template mrdTab="documents" label="Documents">Three documents are attached.</ng-template>
        <ng-template mrdTab="billing" label="Billing" disabled>Not available.</ng-template>
      </mrd-tabs>
    `,
  }),
};

export const Scrollable: Story = {
  args: { value: 'site-1', scrollable: true },
  render: (args) => ({
    props: { ...args, sites: Array.from({ length: 14 }, (_, index) => index + 1) },
    template: `
      <mrd-tabs style="display: block; max-width: 32rem" ${argsToTemplate(args)}>
        @for (site of sites; track site) {
          <ng-template [mrdTab]="'site-' + site" [label]="'Site ' + site">Stock of site {{ site }}.</ng-template>
        }
      </mrd-tabs>
    `,
  }),
};
