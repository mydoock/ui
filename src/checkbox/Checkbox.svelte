<script module lang="ts">
  const sizes = {
    small: { row: 'gap-2 text-caption', face: 'size-4 rounded-sm' },
    medium: { row: 'gap-2.5 text-body', face: 'size-5 rounded-md' },
    large: { row: 'gap-3 text-title', face: 'size-6 rounded-control' },
  }

  const motion =
    'motion-safe:transition motion-safe:duration-(--motion-normal) motion-safe:ease-motion'
</script>

<script lang="ts">
  import { Checkbox as Primitive } from 'bits-ui'

  import type { CheckboxProps } from './types.js'

  const uid = $props.id()

  let {
    size = 'medium',
    label,
    description,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    ref = $bindable(null),
    class: className,
    ...attributes
  }: CheckboxProps = $props()

  const selected = $derived(checked || indeterminate)
  const describedBy = $derived(
    [attributes['aria-describedby'], description && uid + '-description']
      .filter(Boolean)
      .join(' ') || undefined,
  )
</script>

<Primitive.Root
  {...attributes}
  bind:ref
  bind:checked
  bind:indeterminate
  aria-labelledby={
    attributes['aria-labelledby'] ??
    (label && !attributes['aria-label'] ? uid + '-label' : undefined)
  }
  aria-describedby={describedBy}
  data-size={size}
  class={[
    'group/checkbox inline-flex min-h-target min-w-target max-w-full touch-manipulation appearance-none items-center justify-center rounded-control py-1 text-start align-middle font-semibold text-foreground',
    'cursor-pointer disabled:cursor-not-allowed disabled:text-interactive-disabled-foreground aria-readonly:cursor-default',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
    className,
  ]}
>
  <span
    class={['pointer-events-none flex min-w-0 items-start', sizes[size].row]}
  >
    <span class="grid h-lh shrink-0 place-items-center">
      <span
        aria-hidden="true"
        class={[
          'grid place-items-center border text-on-accent forced-colors:border-current',
          'group-aria-invalid/checkbox:border-error group-aria-invalid/checkbox:ring-1 group-aria-invalid/checkbox:ring-error',
          'motion-safe:group-enabled/checkbox:group-not-data-readonly/checkbox:group-active/checkbox:scale-90 motion-safe:group-active/checkbox:duration-80',
          sizes[size].face,
          motion,
          selected
            ? 'border-transparent bg-primary group-enabled/checkbox:group-not-data-readonly/checkbox:group-hover/checkbox:bg-primary-hover group-enabled/checkbox:group-not-data-readonly/checkbox:group-active/checkbox:bg-primary-pressed group-disabled/checkbox:bg-interactive-disabled-foreground forced-colors:bg-[Highlight] forced-colors:text-[HighlightText] forced-colors:forced-color-adjust-none'
            : 'border-foreground-tertiary bg-surface-primary group-enabled/checkbox:group-not-data-readonly/checkbox:group-hover/checkbox:border-primary group-enabled/checkbox:group-not-data-readonly/checkbox:group-hover/checkbox:bg-interactive-hover group-enabled/checkbox:group-not-data-readonly/checkbox:group-active/checkbox:bg-interactive-pressed group-disabled/checkbox:border-interactive-disabled-border group-disabled/checkbox:bg-interactive-disabled',
        ]}
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="size-full"
        >
          <path
            d="M3.5 8.25 6.6 11.4 12.6 4.7"
            pathLength="1"
            stroke-dasharray="1"
            stroke-dashoffset={checked && !indeterminate ? 0 : 1}
            class={[
              'origin-center motion-safe:transition-[stroke-dashoffset,scale,opacity] motion-safe:duration-(--motion-normal) motion-safe:ease-motion',
              (!checked || indeterminate) &&
                'scale-75 opacity-0 motion-safe:duration-(--motion-fast)',
            ]}
          />
          <path
            d="M4 8h8"
            class={[
              'origin-center',
              motion,
              !indeterminate && 'scale-x-50 opacity-0',
            ]}
          />
        </svg>
      </span>
    </span>
    {#if label || description}
      <span class="min-w-0 wrap-anywhere">
        {#if label}
          <span id={uid + '-label'}>{label}</span>
        {/if}
        {#if description}
          <span
            id={uid + '-description'}
            class="block text-caption font-normal text-foreground-secondary group-disabled/checkbox:text-interactive-disabled-foreground"
          >
            {description}
          </span>
        {/if}
      </span>
    {/if}
  </span>
</Primitive.Root>
