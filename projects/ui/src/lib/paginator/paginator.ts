import { booleanAttribute, ChangeDetectionStrategy, Component, input, model } from '@angular/core';
import { Paginator, type PaginatorState } from 'primeng/paginator';

/** Moves through the pages of a list loaded from a server. */
@Component({
  selector: 'mrd-paginator',
  imports: [Paginator],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-paginator
      [totalRecords]="totalRecords()"
      [first]="first()"
      [rows]="pageSize()"
      [rowsPerPageOptions]="pageSizeOptions()"
      [showFirstLastIcon]="showFirstLast()"
      [showCurrentPageReport]="showReport()"
      currentPageReportTemplate="{first}–{last} of {totalRecords}"
      (onPageChange)="change($event)"
    />
  `,
})
export class MrdPaginator {
  /** Number of records in the whole list. */
  readonly totalRecords = input.required<number>();
  /** Index of the first record of the page. */
  readonly first = model(0);
  /** Records per page. */
  readonly pageSize = model(10);
  /** Page sizes the user can choose from. */
  readonly pageSizeOptions = input<number[]>();
  /** Shows the buttons to the first and last page. */
  readonly showFirstLast = input(true, { transform: booleanAttribute });
  /** Shows the range of the page and the total. */
  readonly showReport = input(false, { transform: booleanAttribute });

  protected change(state: PaginatorState): void {
    this.first.set(state.first ?? 0);
    this.pageSize.set(state.rows ?? this.pageSize());
  }
}
