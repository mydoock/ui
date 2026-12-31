<script module lang="ts">
  const sizes = {
    small: { row: 'text-caption', face: 'size-4', dot: 'size-2' },
    medium: { row: 'text-body', face: 'size-5', dot: 'size-2.5' },
    large: { row: 'text-title', face: 'size-6', dot: 'size-3' },
  }
</script>

<script lang="ts">
  import { tick } from 'svelte'

  import type { RadioGroupProps } from './types.js'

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
  }: RadioGroupProps = $props()

  let dot: HTMLSpanElement | undefined

  // Measure the visible dot before Svelte replaces it, including interrupted travel.
  $effect.pre(() => {
    const selection = value
    const origin = dot?.getBoundingClientRect()

    if (!origin) {
      return
    }

    void tick().then(() => {
      if (!dot || value !== selection) {
        return
      }

      const destination = dot.getBoundingClientRect()
      const distance = origin.top - destination.top

      if (!distance || origin.left !== destination.left) {
        return
      }

      // Establish the starting position before enabling the motion-gated transition.
      dot.style.transition = 'none'
      dot.style.translate = `0 ${distance}px`
      dot.getBoundingClientRect()
      dot.style.removeProperty('transition')
      dot.style.removeProperty('translate')
    })
  })
</script>

<div
  {...attributes}
  bind:this={ref}
  role="radiogroup"
  aria-labelledby={uid}
  aria-required={required}
  aria-disabled={disabled}
  data-size={size}
  class={[
    'grid min-w-0 gap-2 text-start text-foreground wrap-anywhere',
    className,
  ]}
>
  <span id={uid} class="text-body font-semibold">{label}</span>
  {#each options as option, index (option.value)}
    <label
      class={[
        'group/radio flex min-h-target min-w-target items-center rounded-control py-1 font-semibold cursor-pointer has-disabled:cursor-not-allowed has-disabled:text-interactive-disabled-foreground has-focus-visible:dook-focus',
        sizes[size].row,
      ]}
    >
      <span class="flex w-full min-w-0 items-start justify-between gap-4">
        <span class="min-w-0">
          {option.label}
          {#if option.description}
            <span
              id={uid + '-description-' + index}
              class="block text-caption font-normal text-foreground-secondary group-has-disabled/radio:text-interactive-disabled-foreground"
            >
              {option.description}
            </span>
          {/if}
        </span>
        <span class="relative grid h-lh shrink-0 place-items-center">
          <input
            type="radio"
            name={name ?? uid}
            value={option.value}
            checked={value === option.value}
            disabled={disabled || option.disabled}
            {required}
            aria-label={option.label}
            aria-describedby={
              option.description ? uid + '-description-' + index : undefined
            }
            onchange={() => {
              value = option.value
              onValueChange?.(value)
            }}
            class={[
              'appearance-none cursor-inherit rounded-full border border-foreground-tertiary bg-surface-primary outline-none checked:border-2 checked:border-primary disabled:border-interactive-disabled-border disabled:bg-interactive-disabled disabled:checked:border-interactive-disabled-foreground group-hover/radio:enabled:border-primary forced-colors:appearance-auto dook-motion:transition-colors dook-motion:duration-(--motion-fast)',
              sizes[size].face,
            ]}
          />
          {#if value === option.value}
            <span
              bind:this={dot}
              aria-hidden="true"
              data-radio-dot
              class={[
                'pointer-events-none absolute z-10 rounded-full bg-primary group-has-disabled/radio:bg-interactive-disabled-foreground forced-colors:hidden dook-motion:transition-[translate] dook-motion:duration-(--motion-normal) dook-motion:ease-[cubic-bezier(0.22,0.85,0.35,1.08)]',
                sizes[size].dot,
              ]}
            ></span>
          {/if}
        </span>
      </span>
    </label>
  {/each}
</div>
