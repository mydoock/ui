<script lang="ts">
  import { Separator } from 'bits-ui'

  import type { SeparatorProps } from './types.js'

  let {
    orientation = 'horizontal',
    decorative = false,
    ref = $bindable(null),
    class: className,
    ...attributes
  }: SeparatorProps = $props()
</script>

<Separator.Root
  {...attributes}
  bind:ref
  {orientation}
  {decorative}
  class={[
    'shrink-0 self-stretch',
    orientation === 'horizontal' ? 'w-full border-t' : 'border-s',
    decorative ? 'border-border-subtle' : 'border-border-strong',
    className,
  ]}
/>
