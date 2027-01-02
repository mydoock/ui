import type { ReactElement } from 'react'

import { cn } from '../../utils/cn'
import { controlClasses } from '../../utils/shared-styles/control'
import type { TextareaProps } from './Textarea.types'

export function Textarea({ className, ...props }: TextareaProps): ReactElement {
  return (
    <textarea
      data-slot="textarea"
      dir="auto"
      className={cn(
        controlClasses,
        'field-sizing-content max-h-[12lh] min-h-16 resize-none px-2.5 py-2 leading-normal',
        className,
      )}
      {...props}
    />
  )
}
