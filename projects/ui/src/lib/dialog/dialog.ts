import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  contentChild,
  Directive,
  input,
  model,
} from '@angular/core';
import { Dialog } from 'primeng/dialog';

export type MrdDialogSize = 'small' | 'medium' | 'large';

const WIDTHS: Record<MrdDialogSize, string> = {
  small: '24rem',
  medium: '36rem',
  large: '56rem',
};

/** Marks the actions of a dialog. */
@Directive({ selector: '[mrdDialogFooter]' })
export class MrdDialogFooter {}

/** Asks for a decision or a short input without leaving the page. */
@Component({
  selector: 'mrd-dialog',
  imports: [Dialog],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-dialog
      appendTo="body"
      [modal]="true"
      [draggable]="false"
      [resizable]="false"
      [header]="header()"
      [closable]="closable()"
      [closeOnEscape]="closable()"
      [dismissableMask]="dismissableMask()"
      [style]="style()"
      [breakpoints]="{ '640px': '92vw' }"
      [footerTemplate]="footer() ? footerContent : undefined"
      [(visible)]="visible"
    >
      <ng-content />
    </p-dialog>
    <ng-template #footerContent><ng-content select="[mrdDialogFooter]" /></ng-template>
  `,
})
export class MrdDialog {
  /** Whether the dialog is open. */
  readonly visible = model(false);
  /** Title of the dialog. */
  readonly header = input.required<string>();
  /** Width of the dialog. */
  readonly size = input<MrdDialogSize>('medium');
  /** Shows the close button and closes on Escape. */
  readonly closable = input(true, { transform: booleanAttribute });
  /** Closes on a click outside. */
  readonly dismissableMask = input(false, { transform: booleanAttribute });

  protected readonly footer = contentChild(MrdDialogFooter);
  protected readonly style = computed(() => ({ width: WIDTHS[this.size()] }));
}
