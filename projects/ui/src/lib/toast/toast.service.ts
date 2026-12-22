import { inject, Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

export type MrdToastSeverity = 'success' | 'info' | 'warn' | 'error';

export interface MrdToastOptions {
  detail?: string;
  /** Time on screen, in milliseconds. Errors stay until dismissed. */
  life?: number;
}

/** Shows short feedback after an action. */
@Injectable({ providedIn: 'root' })
export class MrdToastService {
  private readonly messages = inject(MessageService);

  show(severity: MrdToastSeverity, summary: string, options: MrdToastOptions = {}): void {
    this.messages.add({
      severity,
      summary,
      detail: options.detail,
      life: options.life ?? 5000,
      sticky: severity === 'error' && options.life === undefined,
    });
  }

  clear(): void {
    this.messages.clear();
  }
}
