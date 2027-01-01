<script module lang="ts">
  import type { SurfaceMaterial, SurfaceProps, SurfaceRadius } from './types.js'

  const materials = {
    'solid': 'material-solid',
    'subtle': 'material-subtle',
    'elevated': 'material-elevated',
    'glass': 'material-glass',
    'glass-elevated': 'material-glass-elevated',
  } satisfies { [key in SurfaceMaterial]: string }

  const radii = {
    control: 'rounded-control',
    card: 'rounded-card',
    dialog: 'rounded-dialog',
    pill: 'rounded-pill',
  } satisfies { [key in SurfaceRadius]: string }
</script>

<script lang="ts">
  let {
    material = 'solid',
    radius = 'card',
    ref = $bindable(null),
    children,
    class: className,
    ...attributes
  }: SurfaceProps = $props()
</script>

<div
  {...attributes}
  bind:this={ref}
  class={[
    'min-w-0 text-start wrap-anywhere text-foreground',
    materials[material],
    radii[radius],
    className,
  ]}
>
  {@render children()}
</div>
