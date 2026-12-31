import type { Snippet } from 'svelte'
import type { HTMLAnchorAttributes } from 'svelte/elements'

export type LinkSize = 'small' | 'medium' | 'large'

export type LinkProps = HTMLAnchorAttributes & {
  href: string
  size?: LinkSize
  indicator?: 'none' | 'arrow' | 'external'
  ref?: HTMLAnchorElement | null
  children: Snippet
}
