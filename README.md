# Dook UI

Start with the [Dook UI design specification](docs/design-system/README.md) for visual standards, component behavior and verification.

`@mydook/ui` ships Svelte components, Dook color tokens and a Tailwind CSS v4 preset. Its monochromatic accent is pure black in light appearance and pure white in dark appearance. Independent neutral ramps shape each appearance, with semantic hues reserved for status roles.

## Use

Install `@mydook/ui` alongside Tailwind CSS 4. Import the preset after Tailwind:

```css
@import 'tailwindcss';
@import '@mydook/ui/preset.css';
```

Set `data-theme="light"` or `data-theme="dark"` on the document root for an explicit appearance. Without an explicit value, the preset follows `prefers-color-scheme`.

The preset clears Tailwind’s default color palette and keeps its non-color utilities. It exposes semantic utilities such as `bg-surface-canvas`, `bg-surface-glass`, `text-foreground`, `text-link`, `border-border-default`, `bg-primary`, and `bg-success-background`. Import `preset.css` as the single entry point so its token layers stay together.

## Typography

Set `lang="fa" dir="rtl"` or `lang="en" dir="ltr"` on the document root. The host supplies translated labels and local Estedad and Nunito Sans faces at weights 400 and 600. Each language stack includes the other family for mixed text, followed by system fallbacks. The preset makes no font requests.

Use `text-caption`, `text-body`, `text-input`, `text-title`, `text-section` and `text-heading`. At a 16 px root these render at 12, 13.5, 15, 16, 22 and 28 px respectively. The body defaults to `text-body`. See Tokens → Typography in Storybook.

## Bilingual layout

Update `lang` and `dir` on the same host element. Keep one DOM tree with stable keys. Change labels in place so the current editor, draft, selection and scroll container survive. Avoid moving focus back into an editor when the user deliberately moved to a language control.

Use `text-start`, `ms-auto`, `ps-3` and `border-s-2` for alignment, spacing and accents. Keep DOM reading order. Reserve physical coordinates for measured transforms and the fixed right desktop dock. Mirror only logical navigation glyphs.

- Let interface labels inherit direction. Use `<bdi dir="auto">{title}</bdi>` for inline user text and `dir="auto"` on free-text fields. Preserve typed digits, punctuation and spelling.
- Wrap URLs, domains, email addresses, codes and shortcut sequences in `<bdi dir="ltr">`. Preserve brand direction and set `lang` when known. Keep surrounding sentence punctuation outside the isolated value.
- Format generated dates and numbers in the host locale. Isolate the formatted text and keep machine-readable values stable.
- Use `min-w-0` and `wrap-anywhere` for long values. Preserve the full copyable string. Truncate only when a component explicitly requires it.

Try Tokens → Bilingual. Change the title and URL in Controls, edit the note and switch languages. The example uses `[overflow-anchor:none]` on the textarea to prevent font changes from shifting its scroll position.

## Spacing and sizing

Use `p-card` for 16 px card padding and `gap-controls` for 8 px between independent targets. Reserve at least 44 × 44 CSS pixels per action. For compact controls, center each in a `grid min-h-target min-w-target place-items-center` slot so neighboring hit areas stay separated. The slot reserves space. The control itself must accept clicks throughout the target.

Small, medium and large Buttons pair caption, body and title text with minimum face heights of 40, 44 and 52 px at the default root size. Allow wrapping and growth in both languages. Checkbox marks align with the first line inside a clickable row. See Tokens → Spacing in Storybook.

## Icon

Install `@lucide/svelte` in the host and pass individual components to `Icon`. Choose 16, 18 (default), 20 or 24 px with `size`. Button sets its own icon slot size. Icons inherit text color and use a 1.75 stroke.

Use `<Icon glyph={ArrowRight} mirrorInRtl />` for forward navigation. Leave mirroring off for fixed directions and symbols such as Search. Icons are decorative. Give the action a localized name or supply equivalent text for standalone information.

## Button

Use Svelte 5.33 or later with the preset above. Button renders a native button through Bits UI and defaults to `type="button"`, `variant="primary"` and `size="medium"`.

```svelte
<script lang="ts">
  import { Plus } from '@lucide/svelte'

  import { Button, Icon } from '@mydook/ui'

  let pending = $state(false)
</script>

<Button type="submit" loading={pending}>Save changes</Button>
<Button variant="ghost" size="small" iconOnly aria-label="Add item">
  <Icon glyph={Plus} />
</Button>
```

Choose `primary` for the main action, `secondary` for alternatives, `outline` for a visible boundary, `ghost` for low emphasis and `destructive` for removal. The minimum visual heights for `small`, `medium` and `large` are 40, 44 and 52 px. Small buttons extend their hit area to at least 44 × 44 px. Use `fullWidth` for stacked actions.

Pass decorative SVGs as `leading` or `trailing` snippets. Icon-only buttons require an `aria-label`. Native button attributes and events pass through, and `bind:ref` exposes the button element.

Use `disabled` for unavailable actions. During a request, `loading` preserves the accessible name and focus while blocking repeat clicks. Announce progress and results in a nearby localized `role="status"` region. Guard the form submission handler as well when other controls can submit the same form.

## Keyboard and focus

Apply `focus-visible:dook-focus` to the focusable element. The preset uses the theme ring, a 2 px outline, a 2 px gap and the system Highlight color in forced colors. Reserve 4 px around each control and keep the outline clear of clipping and sticky content.

- Keep Tab and Shift+Tab in DOM reading order. Use native buttons and checkboxes, preserve text editing and IME composition, and provide keyboard alternatives to gestures.
- Within horizontal composites, Right moves physically right and Left moves left in either language. Home and End go to the logical first and last items. Keep ordinary button groups individually tabbable. Implement roving focus with each composite.
- Escape closes only the topmost dismissible layer. Keep nonmodal content reachable. Contain focus inside modals and choose the safest initial action for destructive confirmation.
- After the DOM updates, return focus to the opener unless the action transferred focus elsewhere. If the opener disappeared, use the next surviving item, then the previous one, then the section heading with `tabindex="-1"`. Keep stable IDs across language changes.

Try Tokens → Focus. Tab to Remove, press Enter, then Escape to cancel or Tab and Space to confirm. Remove the middle item, then the last and finally the remaining item to exercise all three fallbacks.

## Motion

Set `data-motion="reduce"` on the document root when the saved preference requests reduced motion. Use `data-motion="system"` otherwise. The Tailwind variant `dook-motion:` enables motion only when both the system and Dook allow it. Keep the final state outside the variant. Apply the variant to transitions, animation utilities and decorative transforms.

Try Tokens → Motion in Storybook. Switch between System and Reduced in the toolbar or change the operating system preference during selection.

## Token structure

- `src/styles/primitives.css` contains neutral and status color ramps. The accent uses neutral endpoints rather than a separate brand hue.
- `src/styles/semantics.css` maps purpose-based roles for surfaces, materials, text, borders, focus, accent, interaction states, and status messages in both themes.
- `src/styles/theme.css` loads the primitive and semantic layers.
- `src/styles/preset.css` maps semantic colors, typography, target size, radii and easing to Tailwind utilities. Its `@source` directive includes the packaged Button so consumers do not need a separate scan path.

Do not use primitive palette values in product components. Use semantic roles so themes and future platform-specific presentations can evolve without changing component intent. The primary accent is `#000000` in light appearance and `#ffffff` in dark appearance; hover and pressed states move through theme-specific neutral steps. Glass surface tokens are translucent materials; keep text on their paired semantic foreground roles and preserve the documented opacity levels over variable backgrounds.

See [foundations](docs/design-system/foundations.md) for role selection and [verification](verify.mjs) for contrast checks. Storybook's palette shows the primitive ramps and semantic roles in Persian and English, in light and dark appearances.

Storybook loads Estedad and Nunito Sans from `.storybook/fonts` for its palette and bilingual interface previews. Their assets and OFL notices are outside the package file allowlist; they are not referenced by package styles, dependencies, or public exports.

## Development

Use Node from `.nvmrc` and pnpm 10.32.1. Run `pnpm install --frozen-lockfile`, then `pnpm check`. Run `pnpm storybook` to inspect the palette and language/theme toolbar controls. The theme toolbar also updates Storybook's manager UI using its native theming API.

## Releases

Develop on `main`, the only long-lived branch. Husky checks staged files and Conventional Commits. Every main push runs CI and semantic-release. The release workflow publishes with npm OIDC and provenance, then deploys Storybook to GitHub Pages.

## Materials

Use `material-solid` for editing, `material-subtle` for groups, `material-elevated` for floating controls and `material-scrim` behind modals. Apply radius, elevation and text utilities separately.

Use `material-glass` for widgets and `material-glass-elevated` for spatial controls. Both default to opaque. Set `data-backdrop="controlled"` on the glass element only when the layout knows the wallpaper is suitable. Remove the attribute when switching to an unknown background. Raw background color utilities provide no fallback logic.

Surface defaults to solid material and card radius. It forwards div attributes and a bindable ref. Add spacing and shadows through `class`. Keep the scrim separate from content.

```svelte
<Surface
  material="glass"
  radius="card"
  class="p-card"
  data-backdrop="controlled"
>
  {workspaceName}
</Surface>
```

The preset enables 20 px blur only when supported, outside forced colors and with no reduced transparency preference. Keep glass layers separate. Nested glass utilities fall back to opaque. Avoid animating the filter.

## Switch

Use a Switch for a preference that takes effect immediately. The whole row toggles with a click, and Space toggles the focused row. Keep the localized label stable. The optional description is announced separately.

```svelte
<Switch label="Reduce motion" bind:checked={reduceMotion} />
```

The host owns persistence. On failure, restore the saved value and explain the error. Use `onCheckedChange` to handle user changes.

## SegmentedControl

Use a short set of mutually exclusive modes. Give the group a localized accessible label and each option a unique, stable, nonempty value.

```svelte
<SegmentedControl
  label="Period"
  name="period"
  options={[
    { value: 'day', label: 'Day' },
    { value: 'week', label: 'Week' },
    { value: 'month', label: 'Month' },
  ]}
  bind:value={period}
/>
```

Initialize `period` to the active mode. Arrow keys select an enabled option. Home and End select the first and last enabled options in reading order. Use `onValueChange` for user changes. Allow at least 44 px per segment plus 4 px for the track padding. Pass a Lucide component as an option’s `icon` to show a glyph in place of its label. The localized label remains the accessible name.

## Link

Use `<Link href="/help" indicator="arrow">Help</Link>` for standalone navigation. The default is medium with no indicator. Use small or large for caption or title text. The arrow follows reading direction. The external icon stays fixed and appears automatically for `target="_blank"`. Include a localized new-tab hint in the accessible name when opening another tab. Wrap URLs in `<bdi dir="ltr">` and user text in `<bdi>`.

## Label

Pair `<Label for="workspace-name" {disabled}>Workspace name</Label>` with `<input id="workspace-name" {disabled} />`. Pass `required` to both elements for mandatory fields. Label displays an asterisk and the control provides native validation and accessible required state. The control handles disabled behavior. Label only styles the text. Use small, medium (default) or large for caption, body or title sizing. Keep links and other actions outside the label.

## Field and Input

Field keeps the hint visible during validation. Spread its snippet argument onto a single control. Field forwards `id` to that control and generates one when omitted. It merges external `aria-describedby` IDs with the current hint and error IDs. The wrapper receives `class` and `ref`.

```svelte
<script lang="ts">
  import { Field, Input } from '@mydook/ui'

  let name = $state('')
  let error = $state('')
</script>

<Field
  id="workspace-name"
  label="Workspace name"
  hint="Choose a name you’ll remember."
  required
  {error}
>
  {#snippet children(control)}
    <Input {...control} name="workspace" bind:value={name} />
  {/snippet}
</Field>
```

Set `error` to a localized message after validation and clear it when resolved. The host owns validation and the draft. Pass `size` (small, medium or large) and `disabled` to Field to apply them to both Label and Input.

Input wraps Bits UI `Input.Root`. Bind `value` or use `onValueChange` to receive edits. Input supports text, search, password, email, tel and url. It uses automatic direction for free text and LTR for email, phone and URL values. Override `dir` when needed. Supply a visible Label or an accessible name when using Input independently.
