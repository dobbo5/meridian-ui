import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { Badge } from 'primeng/badge';

export type MrdBadgeSeverity =
  'primary' | 'secondary' | 'success' | 'info' | 'warn' | 'danger' | 'contrast';
export type MrdBadgeSize = 'small' | 'medium' | 'large' | 'xlarge';

/** Shows a count, or a dot when it has no value. */
@Component({
  selector: 'mrd-badge',
  imports: [Badge],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-badge [value]="value()" [severity]="primeSeverity()" [badgeSize]="primeSize()" />
  `,
})
export class MrdBadge {
  /** Count or short text. Leave it empty for a dot. */
  readonly value = input<string | number>();
  /** Meaning of the badge. */
  readonly severity = input<MrdBadgeSeverity>('primary');
  /** Size of the badge. */
  readonly size = input<MrdBadgeSize>('medium');

  protected readonly primeSeverity = computed(() => {
    const severity = this.severity();
    return severity === 'primary' ? undefined : severity;
  });
  protected readonly primeSize = computed(() => {
    const size = this.size();
    return size === 'medium' ? undefined : size;
  });
}
