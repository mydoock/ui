import type { Snippet } from 'svelte'
import type { HTMLLabelAttributes } from 'svelte/elements'

export type LabelSize = 'small' | 'medium' | 'large'

export type LabelProps = HTMLLabelAttributes & {
  for: string
  size?: LabelSize
  disabled?: boolean
  required?: boolean
  ref?: HTMLLabelElement | null
  children: Snippet
}
