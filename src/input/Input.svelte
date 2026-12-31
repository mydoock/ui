<script module lang="ts">
  const sizes = {
    small: 'px-2 text-caption',
    medium: 'px-3 text-body',
    large: 'min-h-13 px-4 text-title',
  } as const
</script>

<script lang="ts">
  import { Input as BitsInput } from 'bits-ui'

  import type { InputProps } from './types.js'

  let {
    type = 'text',
    size = 'medium',
    value = $bindable(''),
    ref = $bindable(null),
    dir,
    class: className,
    ...attributes
  }: InputProps = $props()
</script>

<BitsInput.Root
  {...attributes}
  {type}
  dir={
    dir ??
    (type === 'url' || type === 'email' || type === 'tel' ? 'ltr' : 'auto')
  }
  bind:ref
  bind:value
  class={[
    'block w-full min-w-0 rounded-control border-0 bg-surface-secondary text-foreground',
    'placeholder:text-placeholder/(--input-placeholder-opacity) enabled:hover:placeholder:text-placeholder/[calc(var(--input-placeholder-opacity)+4%)]',
    'enabled:hover:bg-surface-tertiary disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:text-interactive-disabled-foreground',
    'outline-0 outline-transparent enabled:not-focus:aria-invalid:outline-1 enabled:not-focus:aria-invalid:outline-error/60 focus:outline-2 focus:outline-primary/60',
    'forced-colors:not-focus:outline-1 forced-colors:not-focus:outline-[CanvasText] forced-colors:focus:outline-[Highlight]',
    'dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion',
    size !== 'large' && 'min-h-target',
    sizes[size],
    className,
  ]}
/>
