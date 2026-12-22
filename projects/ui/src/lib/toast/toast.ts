import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Toast } from 'primeng/toast';

export type MrdToastPosition =
  'top-right' | 'top-left' | 'top-center' | 'bottom-right' | 'bottom-left' | 'bottom-center';

/** Where toasts appear. Place it once, at the root of the application. */
@Component({
  selector: 'mrd-toast',
  imports: [Toast],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<p-toast [position]="position()" [breakpoints]="{ '480px': { width: '92vw' } }" />`,
})
export class MrdToast {
  /** Corner of the screen the toasts stack in. */
  readonly position = input<MrdToastPosition>('top-right');
}
