<script module lang="ts">
  const iconSizes = {
    small: 16,
    medium: 18,
    large: 20,
  } as const
</script>

<script lang="ts">
  import { Eye, EyeOff } from '@lucide/svelte'

  import Button from '../button/Button.svelte'
  import Field from '../field/Field.svelte'
  import Icon from '../icon/Icon.svelte'
  import Input from '../input/Input.svelte'
  import type { TextFieldProps } from './types.js'

  let {
    id,
    label,
    hint,
    error,
    size = 'medium',
    disabled = false,
    required = false,
    type = 'text',
    passwordToggleLabels,
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    'class': className,
    inputClass,
    ref = $bindable(null),
    value = $bindable(''),
    ...inputAttributes
  }: TextFieldProps = $props()

  let passwordVisible = $state(false)

  const inputType = $derived(
    type === 'password' && passwordVisible ? 'text' : type,
  )
</script>

<Field
  {id}
  {label}
  {hint}
  {error}
  {size}
  {disabled}
  {required}
  aria-describedby={describedBy}
  class={className}
>
  {#snippet children(control)}
    <div class="flex min-w-0 items-center gap-2">
      <Input
        {...inputAttributes}
        {...control}
        bind:ref
        bind:value
        type={inputType}
        aria-invalid={error ? true : invalid}
        class={['min-w-0 flex-1', inputClass]}
      />
      {#if type === 'password' && passwordToggleLabels}
        <Button
          type="button"
          variant="ghost"
          size={control.size}
          iconOnly
          aria-label={
            passwordVisible
              ? passwordToggleLabels.hide
              : passwordToggleLabels.show
          }
          disabled={control.disabled}
          onclick={() => {
            passwordVisible = !passwordVisible
          }}
        >
          {#snippet children()}
            <Icon
              glyph={passwordVisible ? EyeOff : Eye}
              size={iconSizes[control.size]}
            />
          {/snippet}
        </Button>
      {/if}
    </div>
  {/snippet}
</Field>
