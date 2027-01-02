import type { OTPField as Primitive } from '@base-ui/react/otp-field'

export type OTPFieldRootProps = Omit<Primitive.Root.Props, 'className'> & {
  className?: string
}

export type OTPFieldInputProps = Omit<Primitive.Input.Props, 'className'> & {
  className?: string
}

export type OTPFieldSeparatorProps = Omit<
  Primitive.Separator.Props,
  'className'
> & { className?: string }
