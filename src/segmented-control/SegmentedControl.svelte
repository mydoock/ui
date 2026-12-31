<script module lang="ts">
  const sizes = {
    small:
      'text-caption before:inset-y-2 **:data-segment-indicator:inset-y-2.5',
    medium: 'text-body before:inset-y-1.5 **:data-segment-indicator:inset-y-2',
    large: 'text-title before:inset-y-0.5 **:data-segment-indicator:inset-y-1',
  }
</script>

<script lang="ts">
  import { tick } from 'svelte'

  import Icon from '../icon/Icon.svelte'
  import type { SegmentedControlProps } from './types.js'

  const uid = $props.id()

  let {
    label,
    options,
    size = 'medium',
    name,
    disabled = false,
    required = false,
    value = $bindable(''),
    ref = $bindable(null),
    onValueChange,
    class: className,
    ...attributes
  }: SegmentedControlProps = $props()

  function selectedSurface() {
    return ref?.querySelector<HTMLElement>('[data-segment-indicator]')
  }

  // The selected label owns the final bounds, including after wrapping or mirroring.
  $effect.pre(() => {
    const selection = value
    const origin = selectedSurface()?.getBoundingClientRect()

    if (!origin) {
      return
    }

    void tick().then(() => {
      const indicator = selectedSurface()

      if (!indicator || value !== selection) {
        return
      }

      const destination = indicator.getBoundingClientRect()
      const distance = origin.left - destination.left

      if (!distance || Math.abs(origin.width - destination.width) >= 1) {
        return
      }

      indicator.style.transition = 'none'
      indicator.style.translate = `${distance}px`
      indicator.getBoundingClientRect()
      indicator.style.removeProperty('transition')
      indicator.style.removeProperty('translate')
    })
  })

  function selectBoundary(event: KeyboardEvent) {
    if (!ref || (event.key !== 'Home' && event.key !== 'End')) {
      return
    }

    event.preventDefault()
    const inputs = ref.querySelectorAll<HTMLInputElement>('input:enabled')
    const target = inputs[event.key === 'Home' ? 0 : inputs.length - 1]
    target?.focus()
    target?.click()
  }
</script>

<div
  {...attributes}
  bind:this={ref}
  role="radiogroup"
  aria-label={label}
  aria-required={required}
  aria-disabled={disabled}
  data-size={size}
  class={[
    'relative isolate inline-grid w-fit max-w-full min-w-0 auto-cols-fr grid-flow-col px-0.5 before:absolute before:inset-x-0 before:-z-10 before:rounded-pill before:bg-surface-tertiary',
    sizes[size],
    className,
  ]}
>
  {#each options as option (option.value)}
    <label
      title={option.icon ? option.label : undefined}
      class="relative grid min-h-target min-w-target cursor-pointer place-items-center rounded-pill px-3 py-2.5 text-center font-medium wrap-anywhere text-foreground-secondary has-checked:text-foreground hover:text-foreground has-disabled:cursor-not-allowed has-disabled:text-interactive-disabled-foreground has-focus-visible:dook-focus"
    >
      <input
        type="radio"
        aria-label={option.label}
        name={name ?? uid}
        value={option.value}
        checked={value === option.value}
        disabled={disabled || option.disabled}
        {required}
        onkeydown={selectBoundary}
        onchange={() => {
          value = option.value
          onValueChange?.(value)
        }}
        class="sr-only"
      />
      {#if value === option.value}
        <span
          aria-hidden="true"
          data-segment-indicator
          class="pointer-events-none absolute inset-x-0 -z-10 rounded-pill bg-surface-elevated shadow-xs ring-1 ring-border-subtle forced-colors:border-2 dook-motion:transition-[translate] dook-motion:duration-(--motion-normal) dook-motion:ease-motion"
        ></span>
      {/if}
      {#if option.icon}
        <Icon glyph={option.icon} size={size === 'large' ? 20 : 16} />
        <span class="sr-only">{option.label}</span>
      {:else}
        <span class="min-w-0">{option.label}</span>
      {/if}
    </label>
  {/each}
</div>
