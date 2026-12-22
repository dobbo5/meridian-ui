import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Label, hint and error message around a form control. Internal to the library. */
@Component({
  selector: 'mrd-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (label()) {
      <label class="label" [id]="controlId() + '-label'" [attr.for]="controlId()">
        {{ label() }}
        @if (required()) {
          <span class="required" aria-hidden="true">*</span>
        }
      </label>
    }
    <ng-content />
    @if (invalid() && error()) {
      <small class="error" [id]="controlId() + '-help'">{{ error() }}</small>
    } @else if (hint()) {
      <small class="hint" [id]="controlId() + '-help'">{{ hint() }}</small>
    }
  `,
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }
    .label {
      color: var(--p-text-color);
      font-size: 0.875rem;
      font-weight: 600;
    }
    .required,
    .error {
      color: var(--p-form-field-invalid-placeholder-color);
    }
    .hint {
      color: var(--p-text-muted-color);
    }
  `,
})
export class MrdField {
  readonly controlId = input.required<string>();
  readonly label = input<string>();
  readonly hint = input<string>();
  readonly error = input<string>();
  readonly required = input(false);
  readonly invalid = input(false);
}
