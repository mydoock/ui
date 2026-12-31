<script module lang="ts">
  const liquidMotion = 'dook-motion:duration-500 dook-motion:ease-in-out'
  const sizes = {
    small: { row: 'text-caption', track: 'h-5 w-8', travel: 'start-3' },
    medium: { row: 'text-body', track: 'h-5.5 w-9', travel: 'start-3.5' },
    large: { row: 'text-title', track: 'h-6 w-10', travel: 'start-4' },
  }
</script>

<script lang="ts">
  import { Switch as Primitive } from 'bits-ui'

  import type { SwitchProps } from './types.js'

  const uid = $props.id()

  let {
    size = 'medium',
    label,
    description,
    checked = $bindable(false),
    ref = $bindable(null),
    class: className,
    ...attributes
  }: SwitchProps = $props()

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
  aria-labelledby={
    attributes['aria-labelledby'] ??
    (!attributes['aria-label'] ? uid + '-label' : undefined)
  }
  aria-describedby={describedBy}
  data-size={size}
  class={[
    'group/switch flex min-h-target min-w-target w-full cursor-pointer touch-manipulation items-center rounded-control py-1 text-start font-semibold text-foreground disabled:cursor-not-allowed disabled:text-interactive-disabled-foreground focus-visible:dook-focus',
    sizes[size].row,
    className,
  ]}
>
  <span class="flex w-full min-w-0 items-start justify-between gap-4">
    <span class="min-w-0 wrap-anywhere">
      <span id={uid + '-label'}>{label}</span>
      {#if description}
        <span
          id={uid + '-description'}
          class="block text-caption font-normal text-foreground-secondary group-disabled/switch:text-interactive-disabled-foreground"
        >
          {description}
        </span>
      {/if}
    </span>
    <span aria-hidden="true" class="flex h-lh shrink-0 items-center">
      <span
        class={[
          'rounded-pill p-0.75 group-disabled/switch:opacity-50 forced-colors:forced-color-adjust-none',
          'dook-motion:transition-colors',
          liquidMotion,
          sizes[size].track,
          checked
            ? 'bg-primary text-on-accent group-enabled/switch:group-hover/switch:bg-primary-hover group-enabled/switch:group-active/switch:bg-primary-pressed forced-colors:bg-[Highlight] forced-colors:text-[HighlightText]'
            : 'bg-border-default text-surface-primary forced-colors:bg-[CanvasText] forced-colors:text-[Canvas]',
        ]}
      >
        <Primitive.Thumb
          class={[
            'relative block aspect-square h-full dook-motion:transition-[inset-inline-start]',
            liquidMotion,
            checked ? sizes[size].travel : 'inset-s-0',
          ]}
        >
          <svg
            viewBox="0 0 16 16"
            class="size-full overflow-visible fill-current rtl:-scale-x-100"
          >
            <defs>
              <filter
                id={uid + '-liquid'}
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
                color-interpolation-filters="sRGB"
              >
                <feGaussianBlur stdDeviation="1.4" />
                <feColorMatrix
                  type="matrix"
                  values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8"
                />
              </filter>
            </defs>
            <!-- Offset origins let the two drops separate briefly during travel. -->
            <g filter={'url(#' + uid + '-liquid)'}>
              <circle
                cx="8"
                cy="8"
                r="8"
                class={[
                  'origin-[12.5%_50%] dook-motion:transition-transform',
                  liquidMotion,
                  checked && 'scale-0',
                ]}
              />
              <circle
                cx="8"
                cy="8"
                r="8"
                class={[
                  'origin-[87.5%_50%] dook-motion:transition-transform',
                  liquidMotion,
                  !checked && 'scale-0',
                ]}
              />
            </g>
          </svg>
        </Primitive.Thumb>
      </span>
    </span>
  </span>
</Primitive.Root>
