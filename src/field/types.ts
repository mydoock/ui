import type { Snippet } from 'svelte'
import type { HTMLAttributes } from 'svelte/elements'

import type { LabelSize } from '../label/types.js'

export type FieldSize = LabelSize

export interface FieldControlProps {
  'id': string
  'size': FieldSize
  'disabled': boolean
  'required': boolean
  'aria-describedby'?: string
  'aria-invalid'?: boolean
}

export type FieldProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children' | 'aria-invalid'
> & {
  label: string
  hint?: string
  error?: string
  size?: FieldSize
  disabled?: boolean
  required?: boolean
  ref?: HTMLDivElement | null
  children: Snippet<[FieldControlProps]>
}
