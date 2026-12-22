import { ChangeDetectionStrategy, Component, computed, forwardRef, input } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { RadioButton } from 'primeng/radiobutton';

import { MrdFormControl } from '../shared/form-control';
import { type MrdSize, toPrimeSize } from '../shared/size';
import { uniqueId } from '../shared/unique-id';

export interface MrdRadioOption {
  label: string;
  value: string;
  disabled?: boolean;
}

/** Picks one option when all of them should stay visible, up to six. */
@Component({
  selector: 'mrd-radio-group',
  imports: [FormsModule, RadioButton],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MrdRadioGroup), multi: true },
  ],
  template: `
    <fieldset [class.horizontal]="orientation() === 'horizontal'">
      <legend>{{ label() }}</legend>
      @for (option of options(); track option.value) {
        <div class="option" [class.disabled]="isDisabled() || option.disabled">
          <p-radiobutton
            [name]="name()"
            [inputId]="name() + '-' + option.value"
            [value]="option.value"
            [size]="primeSize()"
            [invalid]="invalid()"
            [disabled]="isDisabled() || !!option.disabled"
            [ngModel]="value()"
            [ngModelOptions]="{ standalone: true }"
            (ngModelChange)="commit($event)"
            (onBlur)="onTouched()"
          />
          <label [attr.for]="name() + '-' + option.value">{{ option.label }}</label>
        </div>
      }
    </fieldset>
  `,
  styles: `
    fieldset {
      display: flex;
      flex-direction: column;
      gap: 0.625rem;
      margin: 0;
      padding: 0;
      border: 0;
      color: var(--p-text-color);
    }
    .horizontal {
      flex-flow: row wrap;
      column-gap: 1.25rem;
    }
    legend {
      margin-bottom: 0.625rem;
      padding: 0;
      font-size: 0.875rem;
      font-weight: 600;
    }
    .option {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .disabled label {
      opacity: var(--p-disabled-opacity);
    }
  `,
})
export class MrdRadioGroup extends MrdFormControl<string> {
  /** Question the options answer. */
  readonly label = input.required<string>();
  /** Options of the group. */
  readonly options = input.required<MrdRadioOption[]>();
  /** Direction the options are laid out in. */
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
  /** Size of the radio buttons. */
  readonly size = input<MrdSize>('medium');
  /** Name shared by the native inputs. */
  readonly name = input<string>(uniqueId('mrd-radio'));

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
}
