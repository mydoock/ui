'use client'

import type { ReactElement } from 'react'

import { Input as InputPrimitive } from '@base-ui/react/input'

import { cn } from '../../utils/cn'
import type { InputProps } from './Input.types'
import { inputVariants } from './Input.variants'

export function Input({
  className,
  size = 'default',
  ...props
}: InputProps): ReactElement {
  return (
    <InputPrimitive
      data-slot="input"
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  )
}
