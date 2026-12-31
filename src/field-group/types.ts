import type { Snippet } from 'svelte'
import type { HTMLFieldsetAttributes } from 'svelte/elements'

export type FieldGroupProps = Omit<
  HTMLFieldsetAttributes,
  'children' | 'disabled'
> & {
  legend: string
  hint?: string
  error?: string
  disabled?: boolean
  ref?: HTMLFieldSetElement | null
  children: Snippet<[{ disabled: boolean }]>
}
