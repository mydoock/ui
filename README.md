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

## Typography

Set `lang` and `dir` together on the root. Supply local regular and semibold faces for Nunito Sans and Estedad. English tries Nunito Sans first, Persian tries Estedad first, and both fall back to system fonts. Mark language changes within text with `lang`. Pass translated labels and accessible names from the host.

The body defaults to `text-body`. Sizes and line heights scale with the root font size.

| Utility        | Size / line height at 16px |
| -------------- | -------------------------- |
| `text-caption` | 12 / 20                    |
| `text-body`    | 13.5 / 24                  |
| `text-entry`   | 15 / 30                    |
| `text-title`   | 16 / 28                    |
| `text-section` | 22 / 36                    |
| `text-heading` | 28 / 42                    |
