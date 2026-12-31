<script module lang="ts">
  const sizes = {
    small: { text: 'text-caption', icon: 16 },
    medium: { text: 'text-body', icon: 18 },
    large: { text: 'text-title', icon: 20 },
  } as const
</script>

<script lang="ts">
  import { ArrowRight, ExternalLink } from '@lucide/svelte'

  import Icon from '../icon/Icon.svelte'
  import type { LinkProps } from './types.js'

  let {
    href,
    target,
    size = 'medium',
    indicator,
    ref = $bindable(null),
    children,
    class: className,
    ...attributes
  }: LinkProps = $props()

  const mark = $derived(
    indicator ?? (target === '_blank' ? 'external' : 'none'),
  )
</script>

<a
  {...attributes}
  bind:this={ref}
  {href}
  {target}
  class={[
    'inline-flex min-h-target min-w-target max-w-full rounded-control text-link hover:text-link-hover focus-visible:dook-focus',
    'dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion',
    sizes[size].text,
    className,
  ]}
>
  <span class="my-auto flex min-w-0 items-start gap-1">
    <span
      class="min-w-0 wrap-anywhere underline underline-offset-4 hover:decoration-2"
    >
      {@render children()}
    </span>
    {#if mark !== 'none'}
      <span class="grid h-lh shrink-0 place-items-center">
        <Icon
          glyph={mark === 'arrow' ? ArrowRight : ExternalLink}
          size={sizes[size].icon}
          mirrorInRtl={mark === 'arrow'}
        />
      </span>
    {/if}
  </span>
</a>
