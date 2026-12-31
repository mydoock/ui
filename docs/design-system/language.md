# Typography and bilingual layout

[System](README.md) · [Typography](../../src/stories/Typography.svelte) · [Bilingual](../../src/stories/Bilingual.svelte) · [Preset](../../src/styles/preset.css)

## Set the reading rhythm

The host supplies local 400 and 600 weights. The package makes no font requests. English resolves Nunito Sans, Estedad, system-ui, sans-serif. Persian resolves Estedad, Nunito Sans, Tahoma, sans-serif. The second family covers mixed text. Test missing faces as well as loaded fonts. Storybook uses [variable faces](../../.storybook/fonts.css), which can conceal missing intermediate weights in a host.

| Utility        | Size / line in rem | At 16 px  | Application                                                 |
| -------------- | ------------------ | --------- | ----------------------------------------------------------- |
| `text-caption` | .75 / 1.25         | 12 / 20   | Descriptions, hints, errors, small labels                   |
| `text-body`    | .84375 / 1.5       | 13.5 / 24 | Default text and medium controls                            |
| `text-input`   | .9375 / 1.875      | 15 / 30   | Available editing tier. Sized Input uses the control scale. |
| `text-title`   | 1 / 1.75           | 16 / 28   | Legends, local titles, large controls                       |
| `text-section` | 1.375 / 2.25       | 22 / 36   | Section hierarchy                                           |
| `text-heading` | 1.75 / 2.625       | 28 / 42   | Top-level heading                                           |

Keep each `--type-*-size` and `--type-*-line` pair together. Use `font-normal` for supporting copy and `font-semibold` for action labels. SegmentedControl uses `font-medium` locally. The package defines no tracking scale. **Proposed** — retain normal letter spacing and native joining for both scripts. Never squeeze Persian to fit, clip diacritics or uppercase arbitrary mixed text. Maintain semantic heading order independently of visual tier.

## Type during state changes

Preserve reading quality first. Use the same semantic tier for equivalent English and Persian roles and check first-line alignment with actual glyphs. During a morph, carry a shared label by position at its natural size. If line breaks or type tiers change, crossfade the two visual layouts while keeping one accessible name. During a live language switch update directly. Recover space by eliminating duplicate headings and redundant metadata before reducing gaps. Never compress tracking, reduce the specified line height or transform live text to fit a compact face.

## Change language without replacing the editor

Set `lang="en" dir="ltr"` or `lang="fa" dir="rtl"` together. Language selects the font and pronunciation, direction sets the inline axis. Use both for a nested language region. The preset sets `--dook-inline-direction` to 1 or −1 on explicit direction boundaries.

Use `text-start`, `ms-auto`, `ps-3`, `border-s-2` and logical inset utilities. Keep DOM order. Avoid double reversal with `flex-row-reverse` in RTL. Reserve physical coordinates for measured geometry and the fixed right dock exception named in the [package guide](../../README.md). Mirror logical navigation arrows once through Icon. Keep external-link symbols, search, brands and fixed directions unchanged.

```svelte
<div class="grid min-w-0 gap-controls text-start">
  <span class="wrap-anywhere"><bdi dir="auto">{title}</bdi></span>
  <span class="wrap-anywhere text-caption text-foreground-secondary">
    <bdi dir="ltr">{url}</bdi>
  </span>
</div>
```

- Keep sentence punctuation outside the isolated value, as in `شناسه <bdi dir="ltr">DK-2048/A</bdi>،`. Use LTR isolation for email, domains, codes and keyboard combinations. Set language on known foreign phrases. Preserve digits, spelling, punctuation and copyable content. Wrap with `min-w-0 wrap-anywhere`. Truncate only under an explicit contract.
- Localize the label, hint, example placeholder and validation message in the surrounding reading order. Keep the label visible. Input defaults to LTR for url, tel and email, auto otherwise. Override `dir` for a technical code. Test empty, first character, selection, paste and IME composition. Do not normalize the draft on each key.
- Format generated dates and numbers in the host locale. Isolate the complete result and retain the machine value. **Proposed** — use `Intl.NumberFormat(locale, { style: 'currency', currency })` with explicit currency, never infer a unit from language. Use `Intl.DateTimeFormat` with the host's calendar and zone and expose a machine-readable datetime. Use tabular numerals where supported for comparing columns. Keep signs and separators attached to their values.
- **Proposed for overlays** — pass the triggering region's language and direction to portaled dialogs, menus, popovers and tips when inheritance breaks. Align to logical start, mirror navigation and recompute physical collisions. Keep close actions reachable at logical end.

In Tokens → Bilingual edit the note, select text and switch languages. Keep a single DOM tree and stable keys. Preserve the draft, selection, scroll container and intended focus. The example disables overflow anchoring on the textarea. Do not force focus back from a language picker. Remeasure moving indicators after direction, font or width changes. Repeat with a long URL and mixed title in both directions.
