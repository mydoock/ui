<script lang="ts">
  import { CircleAlert } from '@lucide/svelte'

  import Icon from '../icon/Icon.svelte'
  import Label from '../label/Label.svelte'
  import type { FieldControlProps, FieldProps } from './types.js'

  const uid = $props.id()

  let {
    id,
    label,
    hint,
    error,
    size = 'medium',
    disabled = false,
    required = false,
    'aria-describedby': describedBy,
    ref = $bindable(null),
    children,
    'class': className,
    ...attributes
  }: FieldProps = $props()

  const hintId = uid + '-hint'
  const errorId = uid + '-error'

  const control = $derived.by((): FieldControlProps => {
    const descriptions = new Set(describedBy?.match(/\S+/g))
    if (hint) {
      descriptions.add(hintId)
    }
    if (error) {
      descriptions.add(errorId)
    }

    return {
      'id': id ?? uid,
      size,
      disabled,
      required,
      'aria-describedby': [...descriptions].join(' ') || undefined,
      'aria-invalid': error ? true : undefined,
    }
  })
</script>

<div
  {...attributes}
  bind:this={ref}
  class={[
    'grid min-w-0 grid-cols-1 gap-controls text-start wrap-anywhere',
    className,
  ]}
>
  <Label for={control.id} {size} {required} {disabled}>{label}</Label>
  {@render children(control)}
  {#if hint}
    <p id={hintId} class="text-caption text-foreground-secondary">{hint}</p>
  {/if}
  {#if error}
    <p
      id={errorId}
      role="alert"
      class="flex items-start gap-1 text-caption text-error"
    >
      <span class="grid h-lh shrink-0 place-items-center">
        <Icon glyph={CircleAlert} size={16} />
      </span>
      <span class="min-w-0">{error}</span>
    </p>
  {/if}
</div>
