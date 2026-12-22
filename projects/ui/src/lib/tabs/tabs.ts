import { NgTemplateOutlet } from '@angular/common';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  contentChildren,
  Directive,
  inject,
  input,
  model,
  TemplateRef,
} from '@angular/core';
import { Tab, TabList, TabPanel, TabPanels, Tabs } from 'primeng/tabs';

/** Content of one tab: `<ng-template mrdTab="details" label="Details">`. */
@Directive({ selector: 'ng-template[mrdTab]' })
export class MrdTab {
  /** Value that identifies the tab. */
  readonly mrdTab = input.required<string>();
  /** Text of the tab. */
  readonly label = input.required<string>();
  /** PrimeIcons class shown before the label. */
  readonly icon = input<string>();
  /** Disables the tab. */
  readonly disabled = input(false, { transform: booleanAttribute });

  readonly template = inject<TemplateRef<void>>(TemplateRef);
}

/** Switches between views of the same subject. */
@Component({
  selector: 'mrd-tabs',
  imports: [NgTemplateOutlet, Tab, TabList, TabPanel, TabPanels, Tabs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-tabs [value]="value()" (valueChange)="select($event)" [scrollable]="scrollable()">
      <p-tablist>
        @for (tab of tabs(); track tab.mrdTab()) {
          <p-tab [value]="tab.mrdTab()" [disabled]="tab.disabled()">
            @if (tab.icon()) {
              <i [class]="tab.icon()" aria-hidden="true"></i>
            }
            {{ tab.label() }}
          </p-tab>
        }
      </p-tablist>
      <p-tabpanels>
        @for (tab of tabs(); track tab.mrdTab()) {
          <p-tabpanel [value]="tab.mrdTab()">
            <ng-container [ngTemplateOutlet]="tab.template" />
          </p-tabpanel>
        }
      </p-tabpanels>
    </p-tabs>
  `,
})
export class MrdTabs {
  /** Value of the open tab. */
  readonly value = model.required<string>();
  /** Scrolls the tab list instead of wrapping it. */
  readonly scrollable = input(false, { transform: booleanAttribute });

  protected readonly tabs = contentChildren(MrdTab);

  protected select(value: string | number | undefined): void {
    if (value !== undefined) this.value.set(String(value));
  }
}
