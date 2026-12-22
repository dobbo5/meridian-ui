import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';

import { MrdTag } from '../tag/tag';
import { MrdCell, MrdDataTable, type MrdRow } from './data-table';

const cities = ['Rotterdam', 'Lyon', 'Hamburg', 'Porto', 'Gdansk', 'Bilbao'];
const statuses = ['Delivered', 'In transit', 'Delayed'];

const shipments: MrdRow[] = Array.from({ length: 24 }, (_, index) => ({
  id: `SH-${1042 + index}`,
  destination: cities[index % cities.length],
  status: statuses[index % statuses.length],
  pallets: ((index * 7) % 40) + 3,
}));

const meta: Meta<MrdDataTable> = {
  title: 'Data/Data Table',
  component: MrdDataTable,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
  },
  args: {
    columns: [
      { field: 'id', header: 'Shipment' },
      { field: 'destination', header: 'Destination' },
      { field: 'status', header: 'Status' },
      { field: 'pallets', header: 'Pallets', align: 'end' },
    ],
    rows: shipments.slice(0, 6),
  },
};

export default meta;
type Story = StoryObj<MrdDataTable>;

export const Default: Story = {};

export const Sortable: Story = {
  args: {
    columns: [
      { field: 'id', header: 'Shipment', sortable: true },
      { field: 'destination', header: 'Destination', sortable: true },
      { field: 'status', header: 'Status' },
      { field: 'pallets', header: 'Pallets', align: 'end', sortable: true },
    ],
  },
};

export const Selectable: Story = {
  args: { selectable: true, selection: shipments.slice(0, 2) },
};

export const Paginated: Story = { args: { rows: shipments, pageSize: 8 } };

export const CustomCells: Story = {
  decorators: [moduleMetadata({ imports: [MrdCell, MrdTag] })],
  render: (args) => ({
    props: {
      ...args,
      severities: { Delivered: 'success', 'In transit': 'info', Delayed: 'warn' },
    },
    template: `
      <mrd-data-table ${argsToTemplate(args)}>
        <ng-template mrdCell="status" let-row>
          <mrd-tag [value]="row.status" [severity]="severities[row.status]" />
        </ng-template>
      </mrd-data-table>
    `,
  }),
};

export const Striped: Story = { args: { striped: true } };

export const Gridlines: Story = { args: { gridlines: true } };

export const Small: Story = { args: { size: 'small' } };

export const Large: Story = { args: { size: 'large' } };

export const Loading: Story = { args: { loading: true } };

export const Empty: Story = { args: { rows: [], emptyMessage: 'No shipment this week' } };
