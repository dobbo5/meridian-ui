import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
} from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Checkbox } from 'primeng/checkbox';

import { MrdFormControl } from '../shared/form-control';
import { type MrdSize, toPrimeSize } from '../shared/size';
import { uniqueId } from '../shared/unique-id';

/** Turns one option on or off, applied when the form is submitted. */
@Component({
  selector: 'mrd-checkbox',
  imports: [Checkbox, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MrdCheckbox), multi: true },
  ],
  template: `
    <p-checkbox
      [binary]="true"
      [inputId]="inputId()"
      [size]="primeSize()"
      [indeterminate]="indeterminate()"
      [invalid]="invalid()"
      [disabled]="isDisabled()"
      [ngModel]="value()"
      [ngModelOptions]="{ standalone: true }"
      (ngModelChange)="commit($event)"
      (onBlur)="onTouched()"
    />
    <label [attr.for]="inputId()" [class.disabled]="isDisabled()">{{ label() }}</label>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      color: var(--p-text-color);
    }
    .disabled {
      opacity: var(--p-disabled-opacity);
    }
  `,
})
export class MrdCheckbox extends MrdFormControl<boolean> {
  /** Label next to the box. */
  readonly label = input.required<string>();
  /** Size of the box. */
  readonly size = input<MrdSize>('medium');
  /** Shows the mixed state of a parent checkbox. */
  readonly indeterminate = input(false, { transform: booleanAttribute });
  /** Id of the native input. */
  readonly inputId = input<string>(uniqueId('mrd-checkbox'));

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
