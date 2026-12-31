import type { Meta, StoryObj } from '@storybook/svelte-vite'

import TextAreaComponent from './TextArea.svelte'
import type { TextAreaSize } from './types.js'

interface TextAreaArgs {
  autoGrow?: boolean
  disabled?: boolean
  maxlength?: number
  maxRows?: number
  required?: boolean
  rows?: number
  size?: TextAreaSize
}

const args: TextAreaArgs = {
  size: 'medium',
  rows: 3,
  autoGrow: false,
  maxlength: 280,
  maxRows: 8,
  required: false,
  disabled: false,
}

const meta: Meta = {
  title: 'Components/TextArea',
  component: TextAreaComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    rows: { control: { type: 'number', min: 2, max: 8 } },
    autoGrow: { control: 'boolean' },
    maxlength: { control: { type: 'number', min: 1, max: 1000 } },
    maxRows: { control: { type: 'number', min: 2, max: 12 } },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  render(controls: TextAreaArgs, context) {
    const persian = context.globals.language === 'fa'
    const numberFormat = new Intl.NumberFormat(persian ? 'fa-IR' : 'en')

    return {
      Component: context.component,
      props: {
        ...controls,
        'aria-label': persian ? 'یادداشت' : 'Note',
        'placeholder': persian ? 'یادداشت خود را بنویسید…' : 'Write a note…',
        'class': 'w-[min(24rem,calc(100vw-2rem))]',
        'remainingLabel'(remaining: number, maximum: number) {
          return persian
            ? `${numberFormat.format(remaining)} نویسه باقی مانده از ${numberFormat.format(maximum)}`
            : `${numberFormat.format(remaining)} characters remaining of ${numberFormat.format(maximum)}`
        },
      },
    }
  },
}

export default meta

export const TextArea: StoryObj<TextAreaArgs> = {}
