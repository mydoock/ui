# @mydook/ui

React 19 library foundation for Dook. Semantic tokens and theme options follow [Ndeko UI](https://ui.ndekocode.dev/). See the [implementation guide](docs/design-system/README.md).

Use Node 26.13.1 and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`, `pnpm storybook` for development and `pnpm check` before release. Vite builds the ES module and TypeScript emits declarations. React and React DOM are peers. Storybook uses React, Vite, Tailwind v4 and the accessibility addon. Its language, theme and motion controls apply to the preview document.

Consumers with Tailwind v4 can register the built library for utility scanning in their CSS.

```css
@import 'tailwindcss';
@import '@mydook/ui/styles.css';
```

Set `data-theme` (system, light or dark), `data-color`, `data-family` and `data-radius` on the document root. Use the named exports `themeColors`, `neutralFamilies`, `themeRadii` and `defaultTheme` for settings. For a custom fill set `data-color="custom"` and supply a validated hex value via `--custom-color`. Defaults are Neutral (black in light mode, white in dark), Zinc and 0.625rem.

Use `bg-primary text-primary-foreground rounded-theme` for actions, `text-primary-ink` for inline emphasis and `bg-accent` for neutral highlights. Primary text contrast uses CSS `contrast-color()` in current Chromium.

Host apps own fonts and application styles. Run `pnpm pack --out ../dook-web/vendor/mydook-ui-react.tgz` to refresh the local integration, then update the file dependency and lockfile in dook-web. No publication is needed.
