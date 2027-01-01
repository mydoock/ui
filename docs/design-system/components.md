# Current component specifications

[System](README.md) · [Named exports](../../src/index.ts) · [State and focus rules](interaction.md)

All sixteen exports are covered below. Read the adjacent `types.ts` for accepted props. Numbers are CSS px at a 16 px root. Triples mean small / medium / large. Sized controls default to medium and use caption / body / title. Unless specified, keep surfaces flat with no shadow, inherit direction, wrap at available width, use the common focus outline on actions and leave static content out of the tab order. An absent state or size is not a request for a new prop.

## Mandatory component review

Apply the three columns from left to right. These rules guide changes to the current components without adding API surface.

| Family                          | 1 · Precision and clarity                                                                           | 2 · Continuity                                                                                                                                  | 3 · Density                                                                                                 |
| ------------------------------- | --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Button, Link, Icon              | Distinguish a command from a destination by silhouette and underline. Preserve the accessible name. | Keep the hit box stationary on press or busy. When launching detail, measure the visible face as origin, excluding its invisible hit extension. | Start with medium. Use small for repeated secondary commands, retain 44 targets and avoid empty icon slots. |
| Checkbox, Switch                | Make state readable from mark or position even without hue. Keep label and description stable.      | Transform the mark or thumb in place. Never translate the entire row.                                                                           | Align to the first line. Allow the description to add height only when present.                             |
| RadioGroup, SegmentedControl    | Use descriptive rows for choices needing explanation and a shared track for short modes.            | Let one marker travel to the selected value while focus remains separately visible. Snap when dimensions invalidate travel.                     | Check the longest translation and the track minimum before choosing segments.                               |
| Label, Field, FieldGroup, Input | Keep labels and validation aligned with their controls. Preserve selection and copyable text.       | Keep the editor mounted. Update validation directly. Never move a caret or delay an error for an animation.                                     | Reuse the 8 and 16 gaps. Do not surround each field with another padded card.                               |

## Actions

### [Button](../../src/button/Button.svelte)

Bits UI native button, default `type="button"`. Semibold centered text, 1 px border, 4 vertical padding, 8 gap. Use intrinsic width or `fullWidth` in a stack. Leading and trailing snippets follow reading order. Wrap long text and keep glyphs fixed.

| Size   | Minimum height × minimum text width | Inline padding | Radius | Icon-only minimum width / glyph |
| ------ | ----------------------------------- | -------------- | ------ | ------------------------------- |
| small  | 40 × 44                             | 12             | 8      | 40 / 16                         |
| medium | 44 × 48                             | 16             | 10     | 44 / 18                         |
| large  | 52 × 56                             | 24             | 12     | 52 / 20                         |

Icon-only uses 4 inline padding and requires `aria-label`. Small expands the hit area with `::after`. Medium radius is control plus 2, a Button-specific interpolation.

- `primary` default uses primary, on-accent, hover and pressed roles. `secondary` uses subtle accent, subtle hover then mixes 7% subtle ink into hover.
- `outline` has a default border. `ghost` has transparent border. Both use foreground on transparent with interactive hover and pressed layers.
- `destructive` uses error ink over error background, mixing 5% then 9% ink into the surface. Keep these blends local.
- Press scales only content. Disabled uses disabled colors. Loading hides content visually in the same grid cell, preserving width and accessible name. It sets busy and aria-disabled and guards clicks while keeping focus unless separately disabled. Do not remove the label or rely on the spinner for announcements.

### [Icon](../../src/icon/Icon.svelte) and [Link](../../src/link/Link.svelte)

Icon accepts a Lucide glyph, 16 / **18 default** / 20 / 24, 1.75 stroke, currentColor, nonshrinking, hidden from accessibility APIs and unfocusable. No surface, padding or interaction. Use `mirrorInRtl` only for logical direction. Name the containing action. Button owns slot size.

Link is a standalone native anchor with required `href`, minimum 44 square, 8 radius for focus, no added padding. Underline offset 4, thickness 2 on hover, link → link-hover over 150 ms. A 4 gap separates wrapping text and first-line 16 / 18 / 20 glyph. `indicator` accepts `none`, `arrow` or `external`. Default none except automatic external for `target="_blank"`. Only arrow mirrors. Supply a localized new-tab hint. Use Button for commands.

## Choices

Checkbox, Switch and RadioGroup options use semibold text, 4 vertical padding, minimum 44 square and 8 row radius. Let the whole row activate the choice. Descriptions use regular secondary caption and accessible description references. Align the mark with the first line even as the description grows. Keep disabled labels legible.

### [Checkbox](../../src/checkbox/Checkbox.svelte)

For independent or mixed selection. Bits UI root with leading 16 / 20 / 24 face, `rounded-sm` / `rounded-md` / `rounded-control`, gap 8 / 10 / 12. Primary surface with tertiary foreground border at rest, interactive hover/press when empty. Checked or indeterminate uses primary and on-accent ink. Invalid adds error edge and ring. Disabled and read-only suppress active styling. Provide label or accessible name and `name` for submission.

Bind `checked` and `indeterminate` separately. Test mixed → checked → unchecked with Space. The check draws via stroke offset and scales from .7, the dash scales horizontally from .5. Both use opacity and fast timing. Keep focus on the row, never the decorative SVG.

### [Switch](../../src/switch/Switch.svelte)

For an immediate boolean preference. Bits UI, full-width row, stable label at start, 16 gap, trailing pill 32×20 / 36×22 / 40×24, 3 inset. Off uses border-default fill with primary-surface thumb. On uses primary and on-accent with primary hover/press. Disabled track uses half opacity. Space or click toggles. Bind `checked` or handle `onCheckedChange`. On failed persistence restore the saved value and explain.

The thumb travels 12 / 14 / 16 toward logical end via inline inset. Mirrored SVG and two scaling shapes create the 500 ms morph. Keep this exception isolated. Never delay the preference update to match the thumb.

### [RadioGroup](../../src/radio-group/RadioGroup.svelte)

For mutually exclusive rows with room for explanation. Named radiogroup, visible semibold body label, 8 grid gap. Native radios share a name. Text at start, 16 gap and trailing circular mark 16 / 20 / 24 with dot 8 / 10 / 12. Primary surface, tertiary foreground edge, hover primary edge, checked 2 px primary border and filled dot. Forced colors restore native appearance. Focus outlines the label row. Arrows select enabled options. Test required with no selection and named submission. The 210 ms vertical dot is decorative.

### [SegmentedControl](../../src/segmented-control/SegmentedControl.svelte)

Short modes, radio semantics. Equal columns, 2 inline track padding per side. Each label is at least 44 square with 12 inline and 10 vertical padding, centered medium weight. Tertiary pill track inset vertically 8 / 6 / 2. Selected elevated pill inset 10 / 8 / 4 with subtle ring and `shadow-xs`. Text changes secondary → foreground on hover or selection. Disabled text uses interactive-disabled-foreground. Focus outlines the label independently.

Use stable nonempty option values, localized group and option labels. Optional glyph replaces visible text at 16 / 16 / 20. Native arrows and explicit Home/End select enabled choices. `onValueChange` reports user changes. The backing slides for 210 ms. Reserve at least `44 × count + 4` width and allow wrapping. **Proposed** — switch to RadioGroup if that minimum cannot fit. Never shrink segments below target.

## Forms

### [Label](../../src/label/Label.svelte) and [Input](../../src/input/Input.svelte)

Label is native, semibold, start aligned, intrinsic width capped to parent. No surface, padding, animation or separate focus. Match `for` to the input ID. Required adds a trailing hidden-from-AT asterisk. Disabled changes styling only. Set both states on the control too. Keep actions outside the label.

Input wraps Bits UI `Input.Root`. Bind `value` or use `onValueChange`. Supported types are text (default), search, password, url, email and tel. Follow [language rules](language.md). Fluid width, minimum heights 44 / 44 / 52, inline padding 8 / 12 / 16, radius 8, no border. Secondary fill becomes tertiary on enabled hover. Placeholder uses `--input-placeholder-opacity` at 86% light and 64% dark, plus four percentage points on enabled hover. Disabled uses interactive-disabled fill and ink. Preserve read-only selection.

Input transitions colors over 150 ms. Enabled invalid at rest uses a 1 px error outline at 60%. Focus uses one 2 px primary outline at 60% at the edge, including pointer focus. Forced colors use CanvasText at rest and Highlight on focus. Keep visible error text when focus replaces the outline. Do not stack a second ring.

### [Field](../../src/field/Field.svelte) and [FieldGroup](../../src/field-group/FieldGroup.svelte)

Field stacks Label, one control, optional persistent hint and error in a single column with 8 gaps. Spread its snippet argument to carry ID, size, disabled, required, described-by and invalid state. The wrapper receives class and ref. The host owns validation and the draft.

```svelte
<Field {label} {hint} {error} required>
  {#snippet children(control)}
    <Input {...control} name="title" bind:value={title} />
  {/snippet}
</Field>
```

FieldGroup is an unboxed fieldset with semibold title legend, optional hint 8 below, then 16 before and between children. Forward the snippet's disabled value. Group error follows at 8. Both merge description IDs, use secondary caption hints and error caption with 16 CircleAlert, 4 gap and alert semantics. Keep text wrapping at logical start. Neither wrapper adds motion, shadow or a focus stop.

### [TextField](../../src/text-field/TextField.svelte)

TextField composes Field and Input, forwarding the native type, name, autocomplete, input mode, value and input ref. A password type adds a separate icon-only Button at the logical end, with an 8 px gap and a 44 px minimum target. The host supplies localized show and hide labels. Keep one Input mounted when validation changes its description IDs or invalid state so the draft, selection and IME composition remain intact.

### [TextArea](../../src/text-area/TextArea.svelte)

TextArea wraps Bits UI `Textarea.Root` and forwards native textarea attributes. It defaults to three rows with fixed height and supports native `maxlength`, required, disabled and read-only behavior. `autoGrow` opts into growth from `rows` up to `maxRows` (default 8), then native scrolling keeps longer drafts and the caret reachable. It defaults to `dir="auto"` for mixed-script free text and allows an explicit direction override. `remainingLabel` optionally supplies the host-localized remaining count when `maxlength` is set; the count is associated as a description and uses `aria-live="off"` so typing does not trigger repeated announcements. Keep the same textarea mounted through live language changes.

### [Select](../../src/select/Select.svelte)

Use Select for a single choice from a fixed list. Pass a localized `placeholder` and `options` with unique nonempty string values and localized labels. Use Field for a visible label, hint and error, or supply an accessible name on the trigger. Bind `value` or handle `onValueChange`. Supply `name` for Bits UI form submission and native required validation.

The trigger follows Input sizing and stays in place. Its trailing 18 px chevron turns over 150 ms, instantly under reduced motion. The elevated list follows the trigger’s direction. Its shell expands from 97% at the edge facing the trigger as the list fades and moves 8 px into place over 210 ms. Closing reverses the motion over 150 ms. Reduced motion skips both transitions. Text and touch targets stay full-size. Hover uses a background tint with a forced-colors outline fallback. Rows wrap with 12 px inline padding and at least 44 px height. A trailing check identifies the selection independently of the highlighted row. Type to match labels, use arrows to skip disabled choices, Enter to accept and Escape to cancel.

## Materials and overlays

### [Surface](../../src/surface/Surface.svelte)

Surface renders a passive div with foreground text, logical start alignment and wrapping. It inherits language and direction. Choose `material` from `solid` (default), `subtle`, `elevated`, `glass` and `glass-elevated`. Choose `radius` independently from `control`, `card` (default), `dialog` and `pill`. The [glass safeguards](foundations.md#materials) apply. Supply spacing and elevation through class. Children own semantics, focus and interaction. Surface adds no motion.

### [Separator](../../src/separator/Separator.svelte)

A 1 px strong border marks a meaningful division. It defaults to horizontal and fills the available width. Use `orientation="vertical"` in a flex row or grid to stretch to the row height. The rule inherits direction and exposes its orientation to assistive technology. Set `decorative` for a subtle rule hidden from assistive technology. The parent owns spacing. Neither mode adds motion or a focus stop.
