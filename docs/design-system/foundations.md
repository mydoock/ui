# Foundations

[System](README.md) · [Color story](../../src/stories/Colors.svelte) · [Spacing story](../../src/stories/Spacing.svelte)

## Choose by role

[Primitives](../../src/styles/primitives.css) define neutral endpoints, intermediate steps, green, amber, red, blue and shadow recipes. [Semantics](../../src/styles/semantics.css) assign purpose. [Theme](../../src/styles/theme.css) imports both. [Preset](../../src/styles/preset.css) maps roles to Tailwind and resets the default color palette. Use the preset alone after Tailwind.

Set `data-theme="light"` or `"dark"` at the document root, or omit it to follow system appearance. The dark media branch excludes explicit light. Check both dark paths when editing tokens. Never invert an entire interface or maintain a second palette in components.

This table uses neutral suffixes, light / dark. Resolve by purpose even when light values coincide.

| Purpose                       | Utility                                                                    | Light / dark                  |
| ----------------------------- | -------------------------------------------------------------------------- | ----------------------------- |
| Page                          | `bg-surface-canvas`                                                        | 50 / 950                      |
| Working surface               | `bg-surface-primary`                                                       | 0 / 900                       |
| Group or field                | `bg-surface-secondary`                                                     | 100 / 850                     |
| Stronger inset, track         | `bg-surface-tertiary`                                                      | 150 / 800                     |
| Floating layer                | `bg-surface-elevated`                                                      | 0 / 700                       |
| Dialog panel                  | `bg-surface-overlay`                                                       | 0 / 800                       |
| Inverse fill and ink          | `bg-surface-inverse text-inverse`                                          | 950 with 0 / 50 with 950      |
| Main, supporting, quiet text  | `text-foreground`, `text-foreground-secondary`, `text-foreground-tertiary` | 950, 700, 600 / 50, 100, 200  |
| Placeholder, disabled text    | `text-placeholder`, `text-disabled-foreground`                             | 600, 600 / 200, 300           |
| Subtle, normal, stronger edge | `border-border-subtle`, `border-border-default`, `border-border-strong`    | 200, 500, 600 / 800, 400, 300 |

### State pairs

- `--accent-primary` is exactly **#000000 in light and #ffffff in dark**. Use `bg-primary text-on-accent` with ink 0 / 950. Hover `bg-primary-hover` uses 800 / 100 and active `bg-primary-pressed` uses 700 / 200. `text-foreground` on primary would lose contrast. Links have separate `text-link` and `text-link-hover` plus an underline.
- Secondary actions pair `bg-accent-subtle text-accent-subtle-foreground` with `hover:bg-accent-subtle-hover`. Transparent actions take `hover:bg-interactive-hover active:bg-interactive-pressed` (black 4%, 8% or white 6%, 12%). Avoid applying opacity to the whole control.
- The quiet selection pair is `bg-interactive-selected text-interactive-selected-foreground`. Actual choice components have more specific markers in [components](components.md). Use `bg-interactive-disabled`, `text-interactive-disabled-foreground` and `border-interactive-disabled-border` for disabled control parts. Keep the checked shape visible.
- Success, warning, danger and information map to `success`, `warning`, `error` and `info` respectively. Pair a complete family, e.g. `text-error bg-error-background border border-error-border`. Text and edge use hue step 700 on 50 in light, 300 on 900 in dark except info uses 200 on 900. Do not use status hues as ordinary accents. Follow Field's error mark plus words.
- [Verification](../../verify.mjs) uses 4.5:1 for text and 3:1 for non-text pairs. Test the final composite, including opacity, hover, focus and wallpaper. A passing base token does not certify every blend. Do not rely on a subtle separator as the sole identifying boundary.

**Proposed extension rule.** Demonstrate the missing meaning across states before adding a role. Reuse an existing primitive if possible. Update both theme paths, preset mapping, palette example and contrast checks in one change. Never hard-code a compensating color in a consumer.

## Density and geometry

`--space-1`, `-2`, `-3`, `-4`, `-6`, `-8`, `-12`, `-16` in the space family correspond to 4, 8, 12, 16, 24, 32, 48, 64 px. Only named mappings such as `gap-controls` (8), `p-card` (16) and `min-h-target` (44) carry those specific preset meanings. Numeric Tailwind spacing is rem-based. Measurements here assume a 16 px root.

- Reserve 44 × 44 CSS px per action. Center a compact face in `grid min-h-target min-w-target place-items-center`. Test the clickable perimeter. Empty wrapper padding alone does nothing. Small Button expands with a pseudo-element. Leave 8 between independent target slots and 4 clear for outlines. Contiguous segments share a track.
- Start at medium. Use small for repetitive secondary actions and large when the task needs the title tier. Allow height growth, use `min-w-0 max-w-full` for shrinking content and align adjacent marks to the first line. A 320 px story fixture is an example width, never a package minimum.
- **Proposed layout defaults.** Use 4 between a mark and related caption, 8 inside a field, 16 between fields, 24 between sections. Reserve 32 and above for distinct regions. At 320 wide with 16 px gutters, two equal actions separated by 8 get 140 each. If either minimum exceeds 140, stack full-width. Keep focus visible at 200% zoom. Use local scrolling for irreducible tables only.

### Mandatory density review

Review in priority order. Confirm that alignment and hierarchy identify the primary task. Check that the transforming part has a stable origin and room to expand. Then remove excess space while preserving reading order and target clearance. Use the existing sizes as defaults for comparable new work. Justify deviations with actual content or interaction needs.

| Case                                          | Accept                                                                                    | Reject                                                                                        |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Three independent small icon Buttons in a row | 40 faces centered in 44 slots with 8 between slots, 148 total before outer clearance      | Three touching 40 boxes with overlapping hit extensions, or 52 faces for routine commands     |
| Two medium Input controls in a FieldGroup     | 44 + 16 + 44 = 104 for the two controls and intervening gap alone                         | 52 + 32 + 52 = 136 without a content or accessibility need                                    |
| Field with a hint                             | Body label, 8 gap, 44 Input, 8 gap, caption. At default metrics one line each totals 104. | Reserving a blank error row, applying title text everywhere or adding an extra padded wrapper |
| Three medium segments                         | At least 136 wide including track padding. Measure actual content before placing.         | Compressing below 44 per segment or scaling down the label to make it fit                     |

Measure resting and expanded layouts separately. A popover must not create permanent whitespace in its toolbar. If a target grows for touch or text wraps, let the container grow. Recover space from redundant decoration first.

## Shape and elevation

Follow [Radius Elevation](../../src/stories/RadiusElevation.svelte). The `--corner-radius-*` and `--elevation-*` roles are independent. Changing radius does not create depth.

| Use                  | Recipe                                   | Separation                                                                            |
| -------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------- |
| Field, local control | `rounded-control` 8                      | Flat. Input uses fill, outline Button uses a 1 px border.                             |
| Resting widget       | `rounded-card p-card shadow-widget` 12   | Light `--depth-light` warm pair, vertical offset/blur 7/25 and 1/4. Dark transparent. |
| Floating menu sample | `rounded-card p-card shadow-raised` 12   | Same light recipe, dark `--depth-dark` 9/28.                                          |
| Dialog sample        | `rounded-dialog p-card shadow-dialog` 16 | `--depth-dialog` 18/56 both themes.                                                   |
| Capsule or track     | `rounded-pill` 999                       | Shape alone conveys the track.                                                        |

**Proposed geometry rule.** For concentric shapes choose the nearest smaller radius after subtracting the inset, e.g. 16 outer, 4 inset, 12 inner. Keep rows flat. Use whitespace, then 1 px subtle separators for grouping. Use default or strong edges for necessary delineation. Avoid nested panel shadows. Stack canvas, widget, floating layer, modal scrim, dialog, then the dialog's own popup in that order. Scope portals to the active focus boundary. No global numeric layer scale is defined.

## Materials

Compare [Materials](../../src/stories/Materials.svelte) with the radius example. `material-solid` is primary for editing, `material-subtle` secondary for groups and `material-elevated` elevated for floating controls. `material-scrim` is a veil (dark neutral 48% / black 68%, Canvas in forced colors). The overlay role is a panel fill.

Use `material-glass` for widgets and `material-glass-elevated` for spatial controls. The opaque defaults are primary and elevated. Only set `data-backdrop="controlled"` on the material itself over known suitable imagery. Ordinary tint is white 84% / RGB 23 27 32 at 88%. Elevated is white / RGB 42 48 56 at 96%. The preset checks filter support, no reduced transparency, forced colors off and absence of an ancestor glass utility before enabling 20 px blur. A raw `bg-surface-glass` bypasses these safeguards.

Inspect bright edges and busy details in both themes. Remove the attribute for unknown backgrounds. Keep layers separate and filters stationary. If text or focus becomes ambiguous, return to opaque. Never animate the filter.
