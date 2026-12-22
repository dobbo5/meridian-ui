import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { Tag } from 'primeng/tag';

export type MrdTagSeverity =
  'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';

/** Shows the status or the category of an item. */
@Component({
  selector: 'mrd-tag',
  imports: [Tag],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-tag [value]="value()" [severity]="primeSeverity()" [icon]="icon()" [rounded]="rounded()" />
  `,
})
export class MrdTag {
  /** Text of the tag. */
  readonly value = input.required<string>();
  /** Meaning of the tag. */
  readonly severity = input<MrdTagSeverity>('primary');
  /** PrimeIcons class, for example `pi pi-check`. */
  readonly icon = input<string>();
  /** Pill shape. */
  readonly rounded = input(false, { transform: booleanAttribute });

  protected readonly primeSeverity = computed(() => {
    const severity = this.severity();
    return severity === 'primary' ? undefined : severity;
  });
}
