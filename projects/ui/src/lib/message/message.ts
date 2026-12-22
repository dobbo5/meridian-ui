import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { Message } from 'primeng/message';

import { type MrdSize, toPrimeSize } from '../shared/size';

export type MrdMessageSeverity = 'info' | 'success' | 'warn' | 'error' | 'secondary' | 'contrast';

/** Information that stays in the page, next to what it is about. */
@Component({
  selector: 'mrd-message',
  imports: [Message],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-message
      [severity]="severity()"
      [variant]="primeVariant()"
      [size]="primeSize()"
      [icon]="icon()"
      [closable]="closable()"
      (onClose)="closed.emit()"
    >
      <ng-content />
    </p-message>
  `,
})
export class MrdMessage {
  /** Meaning of the message. */
  readonly severity = input<MrdMessageSeverity>('info');
  /** Visual weight. `simple` suits help under a field. */
  readonly variant = input<'filled' | 'outlined' | 'simple'>('filled');
  /** Size of the message. */
  readonly size = input<MrdSize>('medium');
  /** PrimeIcons class, for example `pi pi-info-circle`. */
  readonly icon = input<string>();
  /** Lets the user dismiss the message. */
  readonly closable = input(false, { transform: booleanAttribute });

  /** Emits once the message is dismissed. */
  readonly closed = output<void>();

  protected readonly primeSize = computed(() => toPrimeSize(this.size()));
  protected readonly primeVariant = computed(() => {
    const variant = this.variant();
    return variant === 'filled' ? undefined : variant;
  });
}
