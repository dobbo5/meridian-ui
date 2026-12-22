import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
} from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { InputText } from 'primeng/inputtext';

import { MrdField } from '../shared/field';
import { MrdFormControl } from '../shared/form-control';
import { type MrdSize, toPrimeSize } from '../shared/size';
import { uniqueId } from '../shared/unique-id';

/** Single-line text field with its label, hint and error message. */
@Component({
  selector: 'mrd-input-text',
  imports: [FormsModule, InputText, MrdField],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MrdInputText), multi: true },
  ],
  template: `
    <mrd-field
      [controlId]="inputId()"
      [label]="label()"
      [hint]="hint()"
      [error]="error()"
      [required]="required()"
      [invalid]="invalid()"
    >
      <input
        pInputText
        fluid
        [id]="inputId()"
        [type]="type()"
        [pSize]="primeSize()"
        [variant]="variant()"
        [invalid]="invalid()"
        [placeholder]="placeholder()"
        [required]="required()"
        [readonly]="readonly()"
        [disabled]="isDisabled()"
        [attr.aria-invalid]="invalid() || null"
        [attr.aria-describedby]="hint() || error() ? inputId() + '-help' : null"
        [ngModel]="value()"
        [ngModelOptions]="{ standalone: true }"
        (ngModelChange)="commit($event)"
        (blur)="onTouched()"
      />
    </mrd-field>
  `,
})
export class MrdInputText extends MrdFormControl<string> {
  /** Label above the field. */
  readonly label = input<string>();
  /** Help below the field. */
  readonly hint = input<string>();
  /** Message that replaces the hint when the field is invalid. */
  readonly error = input<string>();
  /** Placeholder. Never a replacement for the label. */
  readonly placeholder = input('');
  /** Native input type. */
  readonly type = input<'text' | 'email' | 'password' | 'search' | 'tel' | 'url'>('text');
  /** Size of the field. */
  readonly size = input<MrdSize>('medium');
  /** Visual style of the field. */
  readonly variant = input<'outlined' | 'filled'>('outlined');
  /** Marks the field as required. */
  readonly required = input(false, { transform: booleanAttribute });
  /** Shows the value without letting it change. */
  readonly readonly = input(false, { transform: booleanAttribute });
  /** Id of the native input. */
  readonly inputId = input<string>(uniqueId('mrd-input-text'));

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
