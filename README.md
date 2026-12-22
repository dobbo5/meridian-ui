# Meridian UI

The design system of Meridian products: an Angular component library built on
[PrimeNG](https://primeng.org), with the Meridian theme in light and dark.

Storybook: https://dobbo5.github.io/meridian-ui/

Meridian is a fictional company. This repository is a demo.

## Run it

You need Node 24 or later and pnpm.

```bash
pnpm install
pnpm storybook        # http://localhost:6006
```

| Command                | What it does                                   |
| ---------------------- | ---------------------------------------------- |
| `pnpm storybook`       | Runs Storybook in development                  |
| `pnpm build-storybook` | Builds the static Storybook                    |
| `pnpm build`           | Builds the `@meridian/ui` package in `dist/ui` |
| `pnpm test`            | Runs the unit tests                            |
| `pnpm format`          | Formats the code                               |

## Use it

```ts
import { provideMeridianUi } from '@meridian/ui';

export const appConfig: ApplicationConfig = {
  providers: [provideMeridianUi()],
};
```

Add `primeicons/primeicons.css` to the global styles. Set the `mrd-dark` class on `<html>` for the
dark theme.

## Where things live

- `projects/ui/src/theme`: the PrimeNG preset (brand palette, semantic tokens, component tokens)
- `projects/ui/src/lib`: one folder per component, with its stories and tests
- `projects/ui/.storybook`: the Storybook configuration

## Releases

A push to `main` publishes Storybook to GitHub Pages.

PrimeNG stays on version 21, the last major under the MIT license.

## License

[MIT](LICENSE). Third-party credits are in [NOTICE](NOTICE).
