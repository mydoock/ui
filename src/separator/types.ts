import type { Separator } from 'bits-ui'

export type SeparatorOrientation = NonNullable<
  Separator.RootProps['orientation']
>

export type SeparatorProps = Omit<
  Separator.RootProps,
  | 'child'
  | 'children'
  | 'role'
  | 'aria-hidden'
  | 'aria-orientation'
  | 'tabindex'
>
