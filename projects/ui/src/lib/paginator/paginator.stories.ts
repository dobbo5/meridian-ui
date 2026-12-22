import type { Meta, StoryObj } from '@storybook/angular';

import { MrdPaginator } from './paginator';

const meta: Meta<MrdPaginator> = {
  title: 'Data/Paginator',
  component: MrdPaginator,
  args: { totalRecords: 120, pageSize: 10 },
};

export default meta;
type Story = StoryObj<MrdPaginator>;

export const Default: Story = {};

export const WithPageSize: Story = { args: { pageSizeOptions: [10, 25, 50] } };

export const WithReport: Story = { args: { showReport: true, first: 20 } };

export const WithoutFirstLast: Story = { args: { showFirstLast: false } };
