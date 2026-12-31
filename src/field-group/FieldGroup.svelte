<script lang="ts">
  import { CircleAlert } from '@lucide/svelte'

  import Icon from '../icon/Icon.svelte'
  import type { FieldGroupProps } from './types.js'

  const uid = $props.id()
  const hintId = uid + '-hint'
  const errorId = uid + '-error'

  let {
    legend,
    hint,
    error,
    disabled = false,
    ref = $bindable(null),
    children,
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    'class': className,
    ...attributes
  }: FieldGroupProps = $props()

  const descriptions = $derived.by(() => {
    const ids = new Set(describedBy?.match(/\S+/g))
    if (hint) {
      ids.add(hintId)
    }
    if (error) {
      ids.add(errorId)
    }

    return [...ids].join(' ') || undefined
  })
</script>

<fieldset
  {...attributes}
  bind:this={ref}
  {disabled}
  aria-describedby={descriptions}
  aria-invalid={error ? true : invalid}
  class={['min-w-0 text-start wrap-anywhere', className]}
>
  <legend
    class={[
      'max-w-full text-title font-semibold',
      disabled ? 'text-interactive-disabled-foreground' : 'text-foreground',
    ]}
  >
    {legend}
  </legend>
  {#if hint}
    <p id={hintId} class="mt-controls text-caption text-foreground-secondary">
      {hint}
    </p>
  {/if}
  <div class="mt-card grid grid-cols-1 gap-card">
    {@render children({ disabled })}
  </div>
  {#if error}
    <p
      id={errorId}
      role="alert"
      class="mt-controls flex items-start gap-1 text-caption text-error"
    >
      <span class="grid h-lh shrink-0 place-items-center">
        <Icon glyph={CircleAlert} size={16} />
      </span>
      <span class="min-w-0">{error}</span>
    </p>
  {/if}
</fieldset>
