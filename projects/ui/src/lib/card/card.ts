import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Card } from 'primeng/card';

/** Groups content about one subject. Actions go in the `mrdCardFooter` slot. */
@Component({
  selector: 'mrd-card',
  imports: [Card],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-card [header]="header()" [subheader]="subheader()">
      <ng-content />
      <div class="footer"><ng-content select="[mrdCardFooter]" /></div>
    </p-card>
  `,
  styles: `
    :host {
      display: block;
    }
    .footer {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
      margin-top: 1.25rem;
    }
    .footer:empty {
      display: none;
    }
  `,
})
export class MrdCard {
  /** Title of the card. */
  readonly header = input<string>();
  /** Secondary line under the title. */
  readonly subheader = input<string>();
}
