import type { Input } from 'bits-ui'

export type InputSize = 'small' | 'medium' | 'large'

export type InputProps = Omit<
  Input.RootProps,
  'size' | 'type' | 'child' | 'children'
> & {
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url'
  size?: InputSize
}
