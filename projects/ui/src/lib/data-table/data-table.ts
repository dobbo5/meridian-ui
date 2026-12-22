import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChildren,
  Directive,
  inject,
  input,
  model,
  TemplateRef,
} from '@angular/core';
import { TableModule } from 'primeng/table';

import { type MrdSize, toPrimeSize } from '../shared/size';

export interface MrdColumn {
  field: string;
  header: string;
  sortable?: boolean;
  align?: 'start' | 'end';
}

export type MrdRow = Record<string, unknown>;

/** Custom content of a column: `<ng-template mrdCell="status" let-row>`. */
@Directive({ selector: 'ng-template[mrdCell]' })
export class MrdCell {
  /** Field of the column this template renders. */
  readonly mrdCell = input.required<string>();

  readonly template = inject<TemplateRef<{ $implicit: MrdRow }>>(TemplateRef);
}

/** Lists records, with sorting, selection and pagination. */
@Component({
  selector: 'mrd-data-table',
  imports: [NgTemplateOutlet, TableModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-table
      [value]="rows()"
      [columns]="columns()"
      [dataKey]="rowKey()"
      [size]="primeSize()"
      [stripedRows]="striped()"
      [showGridlines]="gridlines()"
      [loading]="loading()"
      [paginator]="pageSize() > 0"
      [rows]="pageSize() || undefined"
      [rowHover]="selectable()"
      [selection]="selection()"
      (selectionChange)="selection.set($event)"
    >
      <ng-template #header>
        <tr>
          @if (selectable()) {
            <th class="select"><p-tableHeaderCheckbox ariaLabel="Select all rows" /></th>
          }
          @for (column of columns(); track column.field) {
            @if (column.sortable) {
              <th [pSortableColumn]="column.field" [class.end]="column.align === 'end'">
                {{ column.header }} <p-sortIcon [field]="column.field" />
              </th>
            } @else {
              <th [class.end]="column.align === 'end'">{{ column.header }}</th>
            }
          }
        </tr>
      </ng-template>
      <ng-template #body let-row>
        <tr>
          @if (selectable()) {
            <td class="select"><p-tableCheckbox [value]="row" ariaLabel="Select row" /></td>
          }
          @for (column of columns(); track column.field) {
            <td [class.end]="column.align === 'end'">
              @if (templates()[column.field]; as template) {
                <ng-container
                  [ngTemplateOutlet]="template"
                  [ngTemplateOutletContext]="{ $implicit: row }"
                />
              } @else {
                {{ row[column.field] }}
              }
            </td>
          }
        </tr>
      </ng-template>
      <ng-template #emptymessage>
        <tr>
          <td class="empty" [attr.colspan]="columns().length + (selectable() ? 1 : 0)">
            {{ emptyMessage() }}
          </td>
        </tr>
      </ng-template>
    </p-table>
  `,
  styles: `
    :host {
      display: block;
    }
    .select {
      width: 3rem;
    }
    .end {
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    .empty {
      padding: 2rem;
      color: var(--p-text-muted-color);
      text-align: center;
    }
  `,
})
export class MrdDataTable {
  /** Columns, in display order. */
  readonly columns = input.required<MrdColumn[]>();
  /** Records to list. */
  readonly rows = input.required<MrdRow[]>();
  /** Field that identifies a record. */
  readonly rowKey = input('id');
  /** Density of the rows. */
  readonly size = input<MrdSize>('medium');
  /** Alternates the background of the rows. */
  readonly striped = input(false, { transform: booleanAttribute });
  /** Draws lines between the cells. */
  readonly gridlines = input(false, { transform: booleanAttribute });
  /** Covers the table while the records load. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Adds a checkbox to each row. */
  readonly selectable = input(false, { transform: booleanAttribute });
  /** Records per page. `0` turns pagination off. */
  readonly pageSize = input(0);
  /** Text shown when there is no record. */
  readonly emptyMessage = input('No results');
  /** Selected records. */
  readonly selection = model<MrdRow[]>([]);

  private readonly cells = contentChildren(MrdCell);
  protected readonly templates = computed<Record<string, TemplateRef<{ $implicit: MrdRow }>>>(() =>
    Object.fromEntries(this.cells().map((cell) => [cell.mrdCell(), cell.template])),
  );
  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
