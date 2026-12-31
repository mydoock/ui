<script module lang="ts">
  import type { HTMLButtonAttributes } from 'svelte/elements'

  import type { ButtonProps } from './types.js'

  const variants = {
    primary: {
      base: 'border-transparent bg-primary text-on-accent',
      interaction: 'hover:bg-primary-hover active:bg-primary-pressed',
    },
    secondary: {
      base: 'border-transparent bg-accent-subtle text-accent-subtle-foreground',
      interaction:
        'hover:bg-accent-subtle-hover active:bg-[color-mix(in_srgb,var(--accent-subtle-hover),var(--accent-subtle-text)_7%)]',
    },
    outline: {
      base: 'border-border-default bg-transparent text-foreground',
      interaction: 'hover:bg-interactive-hover active:bg-interactive-pressed',
    },
    ghost: {
      base: 'border-transparent bg-transparent text-foreground',
      interaction: 'hover:bg-interactive-hover active:bg-interactive-pressed',
    },
    destructive: {
      base: 'border-transparent bg-error-background text-error',
      interaction:
        'hover:bg-[color-mix(in_srgb,var(--status-error-background),var(--status-error-foreground)_5%)] active:bg-[color-mix(in_srgb,var(--status-error-background),var(--status-error-foreground)_9%)]',
    },
  }

  const sizes = {
    small: {
      // Center the transparent hit area on the compact face, including icon-only buttons.
      base: 'relative min-h-10 rounded-control text-caption after:absolute after:size-full after:min-h-target after:min-w-target',
      iconWidth: 'min-w-10',
      padding: 'min-w-target px-3',
      glyph: 'size-4',
    },
    medium: {
      base: 'min-h-target rounded-[calc(var(--corner-radius-control)+2px)] text-body',
      iconWidth: 'min-w-target',
      padding: 'min-w-12 px-4',
      glyph: 'size-4.5',
    },
    large: {
      base: 'min-h-13 rounded-card text-title',
      iconWidth: 'min-w-13',
      padding: 'min-w-14 px-6',
      glyph: 'size-5',
    },
  }

  const fade =
    'dook-motion:transition dook-motion:duration-(--motion-fast) dook-motion:ease-motion'

  const icon =
    'grid shrink-0 place-items-center [&_svg]:size-full dook-motion:starting:scale-82 dook-motion:starting:opacity-0'
</script>

<script lang="ts">
  import { Button as Primitive } from 'bits-ui'

  let {
    variant = 'primary',
    size = 'medium',
    loading = false,
    fullWidth = false,
    iconOnly = false,
    ref = $bindable(null),
    leading,
    trailing,
    children,
    type = 'button',
    disabled,
    onclick,
    class: className,
    ...attributes
  }: ButtonProps = $props()

  // Keep the focused control in the tab order while work is pending.
  function handleClick(
    event: Parameters<NonNullable<HTMLButtonAttributes['onclick']>>[0],
  ): void {
    if (loading || disabled) {
      event.preventDefault()
      event.stopPropagation()
      return
    }

    onclick?.call(event.currentTarget, event)
  }
</script>

<Primitive.Root
  {...attributes}
  bind:ref
  {type}
  {disabled}
  onclick={handleClick}
  aria-busy={loading || attributes['aria-busy']}
  aria-disabled={loading || attributes['aria-disabled']}
  class={[
    'group/button inline-grid max-w-full touch-manipulation appearance-none place-items-center border py-1 text-center align-middle font-semibold',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring forced-colors:border-[ButtonText]',
    'disabled:cursor-not-allowed disabled:border-transparent disabled:bg-interactive-disabled disabled:text-interactive-disabled-foreground',
    'dook-motion:transition dook-motion:duration-(--motion-fast) dook-motion:ease-motion',
    variants[variant].base,
    sizes[size].base,
    iconOnly ? ['px-1', sizes[size].iconWidth] : sizes[size].padding,
    fullWidth && 'w-full',
    !disabled &&
      (loading
        ? 'cursor-progress'
        : [
            'cursor-pointer dook-motion:active:duration-(--motion-press)',
            variants[variant].interaction,
          ]),
    className,
  ]}
  data-variant={variant}
  data-size={size}
  data-icon-only={iconOnly || undefined}
  data-full-width={fullWidth || undefined}
  data-loading={loading || undefined}
>
  <span
    class={[
      'pointer-events-none col-start-1 row-start-1 inline-flex min-w-0 max-w-full items-center justify-center gap-2',
      fade,
      !disabled &&
        !loading &&
        'dook-motion:group-active/button:scale-[0.965] dook-motion:group-active/button:duration-(--motion-press)',
      loading && 'opacity-0 dook-motion:scale-92',
    ]}
  >
    {#if leading}
      <span class={[icon, fade, sizes[size].glyph]} aria-hidden="true">
        {@render leading()}
      </span>
    {/if}
    <span
      class={iconOnly ? [icon, fade, sizes[size].glyph] : 'wrap-anywhere'}
      aria-hidden={iconOnly || undefined}
    >
      {@render children()}
    </span>
    {#if trailing}
      <span class={[icon, fade, sizes[size].glyph]} aria-hidden="true">
        {@render trailing()}
      </span>
    {/if}
  </span>
  <span
    class={[
      'pointer-events-none col-start-1 row-start-1 rounded-full border-2 border-current border-e-transparent forced-colors:forced-color-adjust-none forced-colors:text-[ButtonText]',
      sizes[size].glyph,
      fade,
      loading
        ? 'dook-motion:animate-spin dook-motion:[animation-duration:750ms]'
        : 'opacity-0 dook-motion:scale-50',
    ]}
    aria-hidden="true"
  ></span>
</Primitive.Root>
