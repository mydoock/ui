# @mydook/ui

React 19 library foundation for Dook. Semantic tokens and theme options follow [Ndeko UI](https://ui.ndekocode.dev/). See the [implementation guide](docs/design-system/README.md).

Use Node 26.13.1 and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`, `pnpm dev` for development and `pnpm check` before release. TypeScript emits separate ESM modules and declarations for each public entry point. React and React DOM are peers. Storybook uses React, Vite, Tailwind v4 and the accessibility addon. Its language, theme and motion controls apply to the preview document.

The public API is split into theme, primitives, blocks, and the Tailwind preset. Import the preset after Tailwind; it registers the package's component directories for utility scanning. The primitives entry point exports Button, Label and the compound controls below.

```css
@import 'tailwindcss';
@import '@mydook/ui/preset.css';
```

```tsx
import { Button, Label } from '@mydook/ui/primitives'
import { theme } from '@mydook/ui/theme'
```

Set `data-theme` (system, light or dark), `data-color`, `data-family` and `data-radius` on the document root. Use `theme.themeColors`, `theme.neutralFamilies`, `theme.themeRadii` and `theme.defaultTheme` for settings. Apply changes with `theme.applyTheme()`. For a custom fill set `data-color="custom"` and supply a validated hex value via `--custom-color`. Defaults are Neutral (black in light mode, white in dark), Zinc and 0.625rem.

Use `bg-primary text-primary-foreground rounded-theme` for actions, `text-primary-ink` for inline emphasis and `bg-accent` for neutral highlights. Components consume semantic tokens only. Their values follow NdekoUI's `--primary`, `--background`, `--foreground` and related token names, registered as Tailwind utilities in `src/styles/base.css`.

Set `data-theme` separately to `system`, `light` or `dark`, then call `theme.applyTheme({ color, family, radius, customColor? })` on the same document root. Color options are Neutral, Indigo, Ocean, Lagoon, Forest, Ember, Rose, Plum, Graphite, Sand and Custom. A custom color requires a six digit hex value. Neutral family options are Zinc, Slate and Stone; radii are 0, 0.375rem, 0.625rem and 1rem. The default is Neutral, Zinc and 0.625rem. Every option remaps semantic CSS variables, so components using Tailwind semantic utilities update without component changes.

The plain token entry point is `src/styles/tokens/index.css`. `src/styles/preset.css` imports token values and global theme styles without importing Tailwind itself. Primitive values, semantic defaults, palette colors, neutral families, and radius mappings live in separate files under `src/styles/tokens/`. The public theme namespace is exported from `src/styles/theme.ts`.

Host apps own fonts and application styles. Run `pnpm pack --out ../dook-web/vendor/mydook-ui-react.tgz` to refresh the local integration, then update the file dependency and lockfile in dook-web. No publication is needed.

## Compound controls

Import each control by name. Put state and form props on its root and compose the visible parts as children. Each part accepts a className and has a corresponding exported props type, such as CheckboxRootProps or CheckboxIndicatorProps.

```tsx
import {
  Checkbox,
  Label,
  RadioGroup,
  Segments,
  Switch,
} from '@mydook/ui/primitives'

function Preferences() {
  return (
    <>
      <Label>
        <Checkbox.Root defaultChecked>
          <Checkbox.Indicator />
        </Checkbox.Root>
        Include weekends
      </Label>

      <Label>
        <Switch.Root>
          <Switch.Thumb />
        </Switch.Root>
        Send reminders
      </Label>

      <RadioGroup.Root aria-label="Digest frequency" defaultValue="weekly">
        <Label>
          <RadioGroup.Item value="daily">
            <RadioGroup.Indicator />
          </RadioGroup.Item>
          Daily
        </Label>
        <Label>
          <RadioGroup.Item value="weekly">
            <RadioGroup.Indicator />
          </RadioGroup.Item>
          Weekly
        </Label>
      </RadioGroup.Root>
    </>
  )
}
```

Use `checked` and `onCheckedChange` to control a checkbox or switch. The checkbox indicator shows a check by default and a minus when the root is `indeterminate`. Supply indicator children to replace these marks. Use `value` and `onValueChange` to control a radio group.

```tsx
import { useState } from 'react'

import { Segments } from '@mydook/ui/primitives'

function ViewPicker() {
  const [view, setView] = useState('list')

  return (
    <Segments.Root label="View" value={view} onValueChange={setView}>
      <Segments.Item value="list">
        <Segments.Indicator />
        List
      </Segments.Item>
      <Segments.Item value="bars">
        <Segments.Indicator />
        Bars
      </Segments.Item>
      <Segments.Item value="change" disabled>
        <Segments.Indicator />
        Change
      </Segments.Item>
    </Segments.Root>
  )
}
```

Segments requires a selected value. Selecting the active item keeps it selected. Use unique, stable string values and translate the item content and group label. The indicator moves between selected items and respects reduced motion.

### Migrating from the flat API

Replace the four standalone components with their `Root` parts and add the visible parts shown above. Replace the separate `RadioGroupItem` import with `RadioGroup.Item`. For Segments, map the former `segments` array to children, move `itemClassName` to each item's `className` and pass `isDisabled` as `disabled`. Replace the old root props types with `CheckboxRootProps`, `SwitchRootProps`, `RadioGroupRootProps` and `SegmentsRootProps`. The old `Segment` type described the array entries and is now local to the consumer.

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
