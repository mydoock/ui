<script module lang="ts">
  const sizes = {
    small: 'min-h-target px-2 text-caption',
    medium: 'min-h-target px-3 text-body',
    large: 'min-h-13 px-4 text-title',
  } as const
</script>

<script lang="ts">
  import { Check, ChevronDown } from '@lucide/svelte'
  import { Select as BitsSelect } from 'bits-ui'

  import Icon from '../icon/Icon.svelte'
  import type { SelectProps } from './types.js'

  const uid = $props.id()

  let {
    id = uid,
    options,
    placeholder,
    size = 'medium',
    name,
    disabled = false,
    required = false,
    value = $bindable(''),
    ref = $bindable(null),
    onValueChange,
    class: className,
    ...attributes
  }: SelectProps = $props()

  let open = $state(false)
  let direction = $state<'ltr' | 'rtl'>('ltr')

  // Bits sets its floating wrapper to LTR by default, even inside RTL regions.
  $effect(() => {
    const trigger = ref
    if (!open || !trigger) {
      return
    }

    function syncDirection(): void {
      direction = trigger?.matches(':dir(rtl)') ? 'rtl' : 'ltr'
    }

    syncDirection()

    const observer = new MutationObserver(syncDirection)
    for (let node: Element | null = trigger; node; node = node.parentElement) {
      observer.observe(node, { attributeFilter: ['dir'] })
    }

    return () => {
      observer.disconnect()
    }
  })

  const selected = $derived(
    options.find(option => {
      return option.value === value
    }),
  )
</script>

<BitsSelect.Root
  type="single"
  items={[...options]}
  {name}
  {disabled}
  {required}
  bind:open
  bind:value
  {onValueChange}
>
  <BitsSelect.Trigger
    {...attributes}
    {id}
    bind:ref
    aria-required={required}
    class={[
      'group flex w-full min-w-target items-center gap-controls rounded-control bg-surface-secondary py-1 text-start text-foreground',
      'enabled:hover:bg-surface-tertiary disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:text-interactive-disabled-foreground',
      'outline-0 outline-transparent enabled:not-focus:aria-invalid:outline-1 enabled:not-focus:aria-invalid:outline-error/60 focus:outline-2 focus:outline-primary/60',
      'forced-colors:not-focus:outline-1 forced-colors:not-focus:outline-[CanvasText] forced-colors:focus:outline-[Highlight]',
      'dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion',
      sizes[size],
      className,
    ]}
  >
    <span
      class={[
        'min-w-0 flex-1 wrap-anywhere',
        !selected && !disabled && 'text-placeholder',
      ]}
    >
      <bdi>{selected?.label ?? placeholder}</bdi>
    </span>
    <span
      class="dook-motion:transition-transform dook-motion:duration-(--motion-fast) dook-motion:ease-motion group-aria-expanded:rotate-180"
    >
      <Icon glyph={ChevronDown} />
    </span>
  </BitsSelect.Trigger>

  <BitsSelect.Content
    dir={direction}
    lang={attributes.lang}
    align="start"
    sideOffset={4}
    collisionPadding={16}
    aria-labelledby={attributes['aria-labelledby'] ?? id}
    inert={!open}
    class={[
      'relative isolate z-10 max-h-(--bits-select-content-available-height) min-w-(--bits-select-anchor-width) max-w-[calc(100vw-2rem)] rounded-card text-body font-semibold text-foreground forced-colors:border',
      'before:pointer-events-none before:absolute before:inset-0 before:-z-10 before:rounded-[inherit] before:bg-surface-elevated before:shadow-raised',
      'data-[side=bottom]:before:origin-top data-[side=top]:before:origin-bottom',
      'dook-motion:before:transition-transform dook-motion:before:duration-[inherit] dook-motion:before:ease-motion',
      'dook-motion:transition-[opacity,translate,border-radius] dook-motion:duration-(--motion-normal) dook-motion:ease-motion dook-motion:data-ending-style:duration-(--motion-fast)',
      'dook-motion:data-starting-style:opacity-0 dook-motion:data-starting-style:before:scale-97 dook-motion:data-starting-style:rounded-control',
      'dook-motion:data-ending-style:opacity-0 dook-motion:data-ending-style:before:scale-97 dook-motion:data-ending-style:rounded-control',
      'dook-motion:data-[side=bottom]:data-starting-style:-translate-y-2 dook-motion:data-[side=bottom]:data-ending-style:-translate-y-2',
      'dook-motion:data-[side=top]:data-starting-style:translate-y-2 dook-motion:data-[side=top]:data-ending-style:translate-y-2',
    ]}
  >
    <BitsSelect.Viewport class="overscroll-contain rounded-card p-1">
      {#each options as option (option.value)}
        <BitsSelect.Item
          {...option}
          class="flex min-h-target shrink-0 items-center gap-controls rounded-control px-3 py-1 text-start data-disabled:text-interactive-disabled-foreground data-highlighted:bg-interactive-hover forced-colors:data-highlighted:outline-2 forced-colors:data-highlighted:-outline-offset-2 forced-colors:data-highlighted:outline-[Highlight] data-selected:not-data-highlighted:bg-interactive-selected data-selected:text-interactive-selected-foreground not-data-disabled:active:bg-interactive-pressed dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion"
        >
          {#snippet children({ selected: checked })}
            <span class="min-w-0 flex-1 wrap-anywhere">
              <bdi>{option.label}</bdi>
            </span>
            {#if checked}
              <Icon glyph={Check} />
            {/if}
          {/snippet}
        </BitsSelect.Item>
      {/each}
    </BitsSelect.Viewport>
  </BitsSelect.Content>
</BitsSelect.Root>
