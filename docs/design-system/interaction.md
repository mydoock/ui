# Interaction, motion and accessibility

[System](README.md) · [Motion example](../../src/stories/Motion.svelte) · [Focus example](../../src/stories/Focus.svelte) · [Verification](../../verify.mjs)

## Current motion vocabulary

| Signal  | Token                    | Local example                                                           |
| ------- | ------------------------ | ----------------------------------------------------------------------- |
| Press   | `--motion-press` 90 ms   | Button content scales to .965, Checkbox face to .9. Targets stay fixed. |
| Fast    | `--motion-fast` 150 ms   | Button tint, Link color, Input fill, Checkbox stroke and dash           |
| Normal  | `--motion-normal` 210 ms | Radio dot, segment backing and Motion example selection                 |
| Reduced | `--motion-reduced` 0 ms  | Final appearance without travel                                         |

`ease-motion` maps to `--motion-easing`, cubic-bezier(.2,.8,.2,1). RadioGroup uses cubic-bezier(.22,.85,.35,1.08) for its traveling dot. Switch uses 500 ms ease-in-out for a coupled track and thumb morph. Button's busy spinner uses a 750 ms cycle. These are local effects. Do not copy their durations into routine hover or focus.

Keep state and accessible value independent from the animated layer. The [segmented indicator](../../src/segmented-control/SegmentedControl.svelte) reads the old rectangle before update, waits for `tick()`, ignores stale selection and offsets the new backing by old left minus new left. It skips translation when widths differ by at least 1 px. The [radio dot](../../src/radio-group/RadioGroup.svelte) travels vertically. Interrupting it starts from the visible position. The Motion example measures width and offset, observes direction and resize, snaps on geometry changes and disconnects observers. It demonstrates variable widths while SegmentedControl uses equal columns.

Use this class sequence for a color transition on an enabled surface.

```text
bg-surface-secondary enabled:hover:bg-surface-tertiary
dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion
```

Set root `data-motion="reduce"` for the saved preference or `"system"` otherwise. `dook-motion:` requires both OS no-preference and absence of the root reduction. Keep final values outside the variant. Gate transitions, keyframes and decorative transforms. `motion-safe:` alone misses the saved choice. The preset also sets transition-property to none during reduction. Test both switches during movement, including a busy spinner. Retain the selected mark, readable status and focus.

## Morphing-first decision rule

Before choosing an effect, identify what the user should recognize on both sides of the change. Preserve at least one visible invariant such as the active mark, title, thumbnail or trigger outline. Never depend on motion alone to convey the change.

| Relationship                                                  | Required visual treatment                                                                                                             |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Same control, new value                                       | Keep the target still. Change the mark, stroke, track or backing as in Checkbox, Switch and RadioGroup.                               |
| Same content, more detail                                     | Carry the compact shell into the expanded bounds. Keep a shared label or image identifiable. Reverse on collapse.                     |
| Launcher becomes an editor or focused view                    | Morph from the actual launcher. Return to its current location on dismissal. Preserve the active identity across layout changes.      |
| Unrelated notice, validation, focus, theme or language change | Update directly. A notice can fade when motion is allowed. Do not invent a spatial journey.                                           |
| No reliable origin or motion disabled                         | Preserve hierarchy, content and focus. With no origin use a short local reveal if useful. Under reduction omit all travel and fading. |

The [Morphing Popover](https://motion-primitives.com/docs/morphing-popover) reference demonstrates the trigger becoming the surface. [Morphing Dialog](https://motion-primitives.com/docs/morphing-dialog) demonstrates moving shared content into a focused view. Use these as interaction references only. Implement with Dook UI semantics, Svelte and the existing motion vocabulary. No external API or dependency is implied.

## Proposed implementation for new surfaces

The continuity requirement is mandatory. The following measurements are starting points for review. No dialog, popover, spring engine or dedicated exit token is exported.

1. **Capture and resolve.** Record the real trigger and its viewport rectangle before changing layout. Resolve the final size after Svelte updates and collision placement. Capture the destination in the same coordinate system. Never measure a hidden zero-size element. Keep a stable key connecting both states.
2. **Popover.** For a compact filter button expanding into options, keep the filter icon or name aligned with the panel heading. Position at logical start, flip if needed, then morph the control perimeter into the full panel, including radius to 12. Move the shared mark independently of the shell. Reveal options at their final text size. On selection update the compact summary before returning. On cancellation retain the original value. Keep nonmodal keyboard access.
3. **Dialog.** For a summary card expanding into detail, carry the title and any shared thumbnail to the corresponding final slots. Morph to radius 16 over 210 ms. Preserve image aspect ratio with cropping and crossfade incompatible text layouts. Fade the scrim independently over 150 ms. Mount one named modal and establish its focus boundary immediately. Keep focused content visible throughout. On dismissal return to the same card by identity, even after reorder. If removed, fade locally and use the focus fallback below.
4. **Layout.** For keyed movement, read old boxes together, update once, read final boxes, translate the deltas to zero over 210 ms. Avoid animating layout every frame. Prefer opacity and transforms over full-page width, filter or shadow animation. Use width only for a bounded indicator like the example. No permanent layer promotion.
5. **Interruption.** Retarget from visible geometry on rapid input. Discard obsolete callbacks. On reduction, cancel timers, frames and script animations, clear temporary layers and settle immediately. Never defer state, announcements or focus restoration to animation-end. Test close during entry and reopen during exit.
6. **Springs.** Consider a damped spring for a continuously retargeted surface or gesture release when fixed easing causes a velocity jump. Preserve current position and velocity on retarget. Start critically damped, avoid visible oscillation and stop when displacement is below 0.5 CSS px and speed below 1 px/s. Cap settling at 420 ms and snap to final geometry. Prefer the normal curve for discrete updates. Never run a resting frame loop.

### Geometry and timing

Use the following pseudocode on an inert decorative shell at the final bounds with a top-left transform origin. A and B are measured viewport rectangles. The shell has no accessible name, IDs, event handlers or focusable descendants.

```text
if reduced or either rectangle has zero area → render final state
dx = A.left - B.left
dy = A.top - B.top
sx = A.width / B.width
sy = A.height / B.height
from = translate(dx, dy) scale(sx, sy)
to = identity
```

- Open with normal 210 ms and ease-motion. Fade secondary details over fast 150 ms within that interval. On close remeasure the launcher and return in 150 ms with ease-motion. Use current visual bounds for a reversal. Never mirror measured deltas a second time in RTL.
- Apply nonuniform scale only to the empty shell. Compensate the starting horizontal and vertical radii by dividing the trigger radius by sx and sy respectively. Resolve pill radius to half the smaller dimension first. Keep typography and strokes undistorted. If corner animation causes costly repaint, use a small clipped shell with fixed corners and preserve the shared mark.
- Keep one semantic owner per action. Decorative layers use aria-hidden, inert and pointer-events none. Never animate a focused ancestor to zero opacity. Transfer focus as part of the state change, independently of visual completion. Remove decorative copies after finish, cancellation, navigation or reduction.
- For script motion check the OS media query and the root motion attribute before starting and observe both while active. Cancel on either reduction. Rebase or snap on resize, font load, direction change or scrolling that invalidates the destination.
- Profile repeated open/close in the browser. At 60 Hz one frame has about 16.7 ms, at 120 Hz about 8.3 ms. Reject repeated forced layout per frame, full-viewport filter repaint and idle animation callbacks. Batch measurement around a single layout update, prefer compositor-friendly translate, scale and opacity, and release any temporary layer hints.

## Focus and state contract

Use `focus-visible:dook-focus` on the owner or `has-focus-visible:dook-focus` on its visible label. Follow its radius with a solid 2 px `--focus-ring` outline and 2 px offset. Reserve 4 px beyond the edge. Keep sticky content and overflow clips clear. Forced colors use Highlight. Input uses an explicit edge treatment documented in [components](components.md). Never substitute shadow for the outline.

- Tab and Shift+Tab follow reading order. Ordinary grouped buttons each remain reachable. Use native activation, Space for toggles and native editing keys. For horizontal composites use physical Right/Left and logical Home/End. Skip disabled choices. Preserve IME and offer keyboard equivalents for gestures.
- Escape closes only the topmost dismissible layer. Nonmodal content stays reachable. Contain modal focus and initially choose the safest action in destructive confirmation. After the DOM settles, return to the opener unless focus transferred elsewhere. If removed, use the next surviving item, then previous, then section heading with `tabindex="-1"`. Exercise all three in Tokens → Focus.
- Bind names and descriptions to stable IDs. Use native disabled for unavailable controls and read-only for inspectable, immutable values. Do not equate muted styling or `aria-disabled` with event suppression. During pending work keep the Button named and focused, guard form submission separately and announce progress and results in a localized `role="status"` region. Field errors use `role="alert"`. Avoid duplicate announcements.
- **Proposed state priority.** Disabled blocks press and hover. Busy blocks repeat activation. Focus must remain visible over error and selection. Press temporarily supersedes hover. Release returns to the current persistent state. For combined states test error plus focus, disabled plus checked, busy plus keyboard, and selection without color. Check 4.5:1 text and 3:1 required visual cues against actual adjacent surfaces.
