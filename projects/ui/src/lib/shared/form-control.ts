import { booleanAttribute, computed, Directive, input, model, signal } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';

/** Base of the Meridian form components: works with `[(value)]` and with Angular forms. */
@Directive()
export abstract class MrdFormControl<T> implements ControlValueAccessor {
  /** Current value. */
  readonly value = model<T | null>(null);
  /** Disables the control. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Shows the invalid state. */
  readonly invalid = input(false, { transform: booleanAttribute });

  private readonly disabledByForm = signal(false);
  protected readonly isDisabled = computed(() => this.disabled() || this.disabledByForm());

  private onChange: (value: T | null) => void = () => {};
  protected onTouched: () => void = () => {};

  protected commit(value: T | null): void {
    this.value.set(value);
    this.onChange(value);
  }

  writeValue(value: T | null): void {
    this.value.set(value);
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabledByForm.set(disabled);
  }
}
