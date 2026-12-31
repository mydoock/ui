<script lang="ts">
  import { ChevronRight, Plus } from '@lucide/svelte'

  import Icon from '../../icon/Icon.svelte'
  import Button from '../Button.svelte'
  import type { ButtonArgs } from './types.js'

  let { label = '', icon, ...controls }: ButtonArgs = $props()

  const classes = $derived([
    'max-w-[min(20rem,calc(100vw-2rem))]!',
    controls.fullWidth && 'min-w-[min(20rem,calc(100vw-2rem))]',
  ])
</script>

{#snippet plus()}
  <Icon glyph={Plus} />
{/snippet}

{#snippet arrow()}
  <Icon glyph={ChevronRight} mirrorInRtl />
{/snippet}

{#if icon === 'only'}
  <Button
    {...controls}
    class={classes}
    iconOnly
    aria-label={label}
    children={arrow}
  />
{:else}
  <Button
    {...controls}
    class={classes}
    leading={icon === 'leading' || icon === 'both' ? plus : undefined}
    trailing={icon === 'trailing' || icon === 'both' ? arrow : undefined}
  >
    {label}
  </Button>
{/if}
