<script lang="ts">
  import ArrowRight from '@lucide/svelte/icons/arrow-right'

  import { Button } from './index.js'

  let {
    persian,
    label,
    tone,
    disabled,
    icon,
  }: {
    persian: boolean
    label: string
    tone: 'primary' | 'quiet'
    disabled: boolean
    icon: boolean
  } = $props()
</script>

<Button {tone} {disabled} class="px-6">
  {label || (persian ? 'ادامه' : 'Continue')}
  {#if icon}
    <ArrowRight
      aria-hidden="true"
      strokeWidth={1.75}
      class={persian ? 'rotate-180' : ''}
    />
  {/if}
</Button>
