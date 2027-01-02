import type { ReactElement } from 'react'

import { icon } from './icon'

export function SelectedMark(): ReactElement {
  return (
    <span
      data-slot="selected-mark"
      aria-hidden="true"
      className="chip-3d inline-flex size-4.5 shrink-0 items-center justify-center rounded-full [--chip:var(--primary)] forced-colors:outline"
    >
      <icon.Check strokeWidth={2.5} className="size-3 text-current" />
    </span>
  )
}
