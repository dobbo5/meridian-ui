import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { Button } from 'primeng/button';

import { type MrdSize, toPrimeSize } from '../shared/size';

export type MrdButtonSeverity =
  'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
export type MrdButtonVariant = 'filled' | 'outlined' | 'text' | 'link';

/** Triggers an action. Use one filled primary button per view. */
@Component({
  selector: 'mrd-button',
  imports: [Button],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-button
      [type]="type()"
      [label]="label()"
      [icon]="icon()"
      [iconPos]="iconPosition()"
      [severity]="severity()"
      [variant]="primeVariant()"
      [link]="variant() === 'link'"
      [size]="primeSize()"
      [rounded]="rounded()"
      [fluid]="fluid()"
      [loading]="loading()"
      [disabled]="disabled()"
      [ariaLabel]="ariaLabel()"
      (onClick)="clicked.emit($event)"
    />
  `,
})
export class MrdButton {
  /** Text of the button. */
  readonly label = input<string>();
  /** PrimeIcons class, for example `pi pi-check`. */
  readonly icon = input<string>();
  /** Side of the label the icon sits on. */
  readonly iconPosition = input<'left' | 'right'>('left');
  /** Meaning of the action. */
  readonly severity = input<MrdButtonSeverity>('primary');
  /** Visual weight. */
  readonly variant = input<MrdButtonVariant>('filled');
  /** Size of the button. */
  readonly size = input<MrdSize>('medium');
  /** Native button type. */
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  /** Fully rounded corners, for icon-only buttons. */
  readonly rounded = input(false, { transform: booleanAttribute });
  /** Takes the width of its container. */
  readonly fluid = input(false, { transform: booleanAttribute });
  /** Shows a spinner and blocks clicks. */
  readonly loading = input(false, { transform: booleanAttribute });
  /** Disables the button. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Accessible name, required when there is no label. */
  readonly ariaLabel = input<string>();

  /** Emits when the button is clicked. */
  readonly clicked = output<MouseEvent>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
  protected readonly primeVariant = computed(() => {
    const variant = this.variant();
    return variant === 'outlined' || variant === 'text' ? variant : undefined;
  });
}
