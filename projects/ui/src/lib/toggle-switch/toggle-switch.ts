import { ChangeDetectionStrategy, Component, forwardRef, input } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { ToggleSwitch } from 'primeng/toggleswitch';

import { MrdFormControl } from '../shared/form-control';
import { uniqueId } from '../shared/unique-id';

/** Turns a setting on or off with immediate effect. */
@Component({
  selector: 'mrd-toggle-switch',
  imports: [FormsModule, ToggleSwitch],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    { provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => MrdToggleSwitch), multi: true },
  ],
  template: `
    <p-toggleswitch
      [inputId]="inputId()"
      [invalid]="invalid()"
      [disabled]="isDisabled()"
      [ngModel]="value()"
      [ngModelOptions]="{ standalone: true }"
      (ngModelChange)="commit($event)"
    />
    <label [attr.for]="inputId()" [class.disabled]="isDisabled()">{{ label() }}</label>
  `,
  styles: `
    :host {
      display: inline-flex;
      align-items: center;
      gap: 0.625rem;
      color: var(--p-text-color);
    }
    .disabled {
      opacity: var(--p-disabled-opacity);
    }
  `,
})
export class MrdToggleSwitch extends MrdFormControl<boolean> {
  /** Name of the setting. */
  readonly label = input.required<string>();
  /** Id of the native input. */
  readonly inputId = input<string>(uniqueId('mrd-toggle-switch'));
}
