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

## Motion

Set `data-motion="system"` or `data-motion="reduce"` on the document root before rendering. Either Dook or the OS can reduce motion. The preset cancels CSS animations and transitions and disables smooth scrolling. Put optional effects behind `dook-motion:` and keep final states independent of animation events.

Use the named `usePrefersReducedMotion()` hook in place of Ndeko’s system-only hook. Cancel pending timers, frame callbacks and scripted animations in effect cleanup when the result changes. Restore focus immediately.

## Bilingual layout

Apply `Object.assign(document.documentElement, languageAttributes(language))` on startup and live language changes. Keep the same React tree and stable keys so drafts, focus, selection and scroll survive. Use logical utilities such as `text-start`, `ms-auto`, `ps-3` and `border-s-2`. Mirror directional navigation only.

Use `dir="auto"` on free-text fields and `<bdi dir="auto">` for inline user text. Isolate URLs, email, codes and shortcuts with `<bdi dir="ltr">`. Preserve brand direction and user-entered digits. Format generated dates and numbers in the host locale. Use `min-w-0` and `wrap-anywhere` for long values. See Tokens → Bilingual in Storybook.
