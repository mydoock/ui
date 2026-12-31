import type { Textarea } from 'bits-ui'

export type TextAreaSize = 'small' | 'medium' | 'large'

export type TextAreaProps = Omit<
  Textarea.RootProps,
  'class' | 'children' | 'maxlength' | 'ref' | 'rows'
> & {
  autoGrow?: boolean
  class?: string
  maxRows?: number
  maxlength?: number
  ref?: HTMLTextAreaElement | null
  remainingLabel?: (remaining: number, maximum: number) => string
  rows?: number
  size?: TextAreaSize
}
