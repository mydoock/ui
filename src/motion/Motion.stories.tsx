import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { usePrefersReducedMotion } from './use-prefers-reduced-motion'

const meta = { title: 'Tokens/Motion' } satisfies Meta

export default meta

export const Preferences: StoryObj<typeof meta> = {
  render: function Preferences(_, { globals }) {
    const [end, setEnd] = useState(false)
    const reduced = usePrefersReducedMotion()
    const persian = globals.language === 'fa'

    return (
      <article className="grid gap-2">
        <h1 className="text-title text-balance font-semibold">
          {persian ? 'حرکت' : 'Motion'}
        </h1>
        <output>
          {persian
            ? reduced
              ? 'کاهش حرکت'
              : 'حرکت عادی'
            : reduced
              ? 'Reduced motion'
              : 'Standard motion'}
        </output>
        <div
          aria-hidden="true"
          className="h-1 overflow-hidden rounded-full bg-muted"
        >
          <div
            className={`h-full w-1/2 rounded-full bg-primary dook-motion:transition-transform dook-motion:duration-200 dook-motion:ease-out-strong ${end ? 'ltr:translate-x-full rtl:-translate-x-full' : ''}`}
          />
        </div>
        <button
          type="button"
          className="min-h-11 rounded-full bg-primary px-4 text-primary-foreground"
          onClick={() => {
            setEnd(!end)
          }}
        >
          {persian ? 'جابه‌جایی نشانگر' : 'Move indicator'}
        </button>
      </article>
    )
  },
}
