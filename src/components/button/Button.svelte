<script lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import { tv } from 'tailwind-variants'

  const button = tv({
    base: 'dook-control inline-flex items-center justify-center gap-2 rounded-full px-4',
    variants: { tone: { primary: 'dook-primary', quiet: 'dook-quiet' } },
  })

  let {
    tone = 'primary',
    type = 'button',
    class: classes,
    children,
    ...rest
  }: Omit<HTMLButtonAttributes, 'class'> & {
    class?: string
    tone?: 'primary' | 'quiet'
  } = $props()
</script>

<button {type} class={button({ tone, class: classes })} {...rest}>
  {@render children?.()}
</button>
