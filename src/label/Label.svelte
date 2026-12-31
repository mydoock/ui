<script module lang="ts">
  const sizes = {
    small: 'text-caption',
    medium: 'text-body',
    large: 'text-title',
  } as const
</script>

<script lang="ts">
  import type { LabelProps } from './types.js'

  let {
    for: controlId,
    size = 'medium',
    disabled = false,
    required = false,
    ref = $bindable(null),
    children,
    class: className,
    ...attributes
  }: LabelProps = $props()
</script>

<label
  {...attributes}
  bind:this={ref}
  for={controlId}
  class={[
    'block w-fit max-w-full text-start font-semibold wrap-anywhere',
    disabled
      ? 'cursor-not-allowed text-interactive-disabled-foreground'
      : 'text-foreground',
    sizes[size],
    className,
  ]}
>
  {@render children()}{#if required}
    <span aria-hidden="true" class={disabled ? undefined : 'text-error'}>
      &nbsp;*
    </span>
  {/if}
</label>
