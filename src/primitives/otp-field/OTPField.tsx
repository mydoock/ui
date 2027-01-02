'use client'

import type { ReactElement } from 'react'

import { OTPField as Primitive } from '@base-ui/react/otp-field'

import { cn } from '../../utils/cn'
import { controlClasses } from '../../utils/shared-styles/control'
import type {
  OTPFieldInputProps,
  OTPFieldRootProps,
  OTPFieldSeparatorProps,
} from './OTPField.types'

function OTPFieldRoot({
  className,
  ...props
}: OTPFieldRootProps): ReactElement {
  return (
    <Primitive.Root
      data-slot="otp-field"
      className={cn('flex items-center gap-2', className)}
      {...props}
    />
  )
}

function OTPFieldInput({
  className,
  ...props
}: OTPFieldInputProps): ReactElement {
  return (
    <Primitive.Input
      data-slot="otp-field-input"
      className={cn(
        controlClasses,
        'size-10 p-0 text-center text-base font-medium tabular-nums md:text-base motion-reduce:transition-none in-data-[motion=reduce]:transition-none',
        className,
      )}
      {...props}
    />
  )
}

function OTPFieldSeparator({
  className,
  ...props
}: OTPFieldSeparatorProps): ReactElement {
  return (
    <Primitive.Separator
      data-slot="otp-field-separator"
      className={cn('bg-foreground/20 h-0.5 w-2 rounded-full', className)}
      {...props}
    />
  )
}

export const OTPField = {
  Root: OTPFieldRoot,
  Input: OTPFieldInput,
  Separator: OTPFieldSeparator,
} as const
