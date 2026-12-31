import type { Snippet } from 'svelte'
import type { HTMLButtonAttributes } from 'svelte/elements'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'ghost'
  | 'destructive'

export type ButtonSize = 'small' | 'medium' | 'large'

export type ButtonProps = HTMLButtonAttributes & {
  variant?: ButtonVariant
  size?: ButtonSize
  loading?: boolean
  fullWidth?: boolean
  ref?: HTMLButtonElement | null
  leading?: Snippet
  trailing?: Snippet
  children: Snippet
} & ({ iconOnly?: false } | { 'iconOnly': true; 'aria-label': string })
