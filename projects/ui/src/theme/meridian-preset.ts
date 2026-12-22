import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

import { components } from './components';
import { primitive } from './primitive';
import { semantic } from './semantic';

/** The Meridian theme: Aura with the brand ramps, semantic tokens and component overrides. */
export const MeridianPreset = definePreset(Aura, {
  primitive,
  semantic,
  components,
});
