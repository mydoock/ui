import type { InputProps } from '../input/types.js'

export type TextFieldSize = NonNullable<InputProps['size']>

export type TextFieldType = NonNullable<InputProps['type']>

export interface TextFieldPasswordLabels {
  show: string
  hide: string
}

type TextFieldBaseProps = Omit<
  InputProps,
  | 'aria-describedby'
  | 'class'
  | 'disabled'
  | 'id'
  | 'ref'
  | 'required'
  | 'size'
  | 'type'
> & {
  'aria-describedby'?: string
  'class'?: string
  'disabled'?: boolean
  'error'?: string
  'hint'?: string
  'id'?: string
  'inputClass'?: string
  'label': string
  'ref'?: HTMLInputElement | null
  'required'?: boolean
  'size'?: TextFieldSize
}

export type TextFieldProps = TextFieldBaseProps &
  (
    | {
        type?: Exclude<TextFieldType, 'password'>
        passwordToggleLabels?: never
      }
    | {
        type: 'password'
        passwordToggleLabels: TextFieldPasswordLabels
      }
  )
