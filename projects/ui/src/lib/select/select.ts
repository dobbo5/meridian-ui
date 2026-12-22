import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  input,
} from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { Select } from 'primeng/select';

import { MrdField } from '../shared/field';
import { MrdFormControl } from '../shared/form-control';
import { type MrdSize, toPrimeSize } from '../shared/size';
import { uniqueId } from '../shared/unique-id';

export interface MrdSelectOption {
  label: string;
  value: unknown;
  disabled?: boolean;
}

/** Picks one value from a list. Turn the filter on above ten options. */
@Component({
  selector: 'mrd-select',
  imports: [FormsModule, MrdField, Select],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MrdSelect), multi: true },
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
      <p-select
        fluid
        appendTo="body"
        optionLabel="label"
        optionValue="value"
        optionDisabled="disabled"
        [inputId]="inputId()"
        [ariaLabelledBy]="label() ? inputId() + '-label' : undefined"
        [options]="options()"
        [placeholder]="placeholder()"
        [size]="primeSize()"
        [variant]="variant()"
        [filter]="filter()"
        [showClear]="clearable()"
        [loading]="loading()"
        [invalid]="invalid()"
        [disabled]="isDisabled()"
        [ngModel]="value()"
        [ngModelOptions]="{ standalone: true }"
        (ngModelChange)="commit($event)"
        (onBlur)="onTouched()"
      />
    </mrd-field>
  `,
})
export class MrdSelect extends MrdFormControl<unknown> {
  /** Options of the list. */
  readonly options = input<MrdSelectOption[]>([]);
  /** Label above the field. */
  readonly label = input<string>();
  /** Help below the field. */
  readonly hint = input<string>();
  /** Message that replaces the hint when the field is invalid. */
  readonly error = input<string>();
  /** Text shown while nothing is selected. */
  readonly placeholder = input('Select an option');
  /** Size of the field. */
  readonly size = input<MrdSize>('medium');
  /** Visual style of the field. */
  readonly variant = input<'outlined' | 'filled'>('outlined');
  /** Adds a search field to the list. */
  readonly filter = input(false, { transform: booleanAttribute });
  /** Lets the user remove the selection. */
  readonly clearable = input(false, { transform: booleanAttribute });
  /** Shows a spinner while the options load. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Marks the field as required. */
  readonly required = input(false, { transform: booleanAttribute });
  /** Id of the focusable element. */
  readonly inputId = input<string>(uniqueId('mrd-select'));

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
