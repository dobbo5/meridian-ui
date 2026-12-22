import { type EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { MessageService } from 'primeng/api';
import { providePrimeNG } from 'primeng/config';

import { MeridianPreset } from './meridian-preset';

/** Class to set on `<html>` to switch an application to the dark theme. */
export const MERIDIAN_DARK_CLASS = 'mrd-dark';

/** Registers the Meridian theme. Call it once, in the application config. */
export function provideMeridianUi(): EnvironmentProviders {
  return makeEnvironmentProviders([
    MessageService,
    providePrimeNG({
      ripple: false,
      theme: {
        preset: MeridianPreset,
        options: {
          prefix: 'p',
          darkModeSelector: `.${MERIDIAN_DARK_CLASS}`,
          cssLayer: false,
        },
      },
    }),
  ]);
}
