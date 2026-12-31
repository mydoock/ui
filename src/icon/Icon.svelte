<script lang="ts">
  import type { IconProps } from './types.js'

  let { glyph: Glyph, size = 18, mirrorInRtl = false }: IconProps = $props()
</script>

<Glyph
  {size}
  strokeWidth={1.75}
  color="currentColor"
  class={
    mirrorInRtl ? 'shrink-0 scale-x-(--dook-inline-direction)' : 'shrink-0'
  }
  aria-hidden="true"
  focusable="false"
/>
