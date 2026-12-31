import type { Meta, StoryObj } from '@storybook/svelte-vite'

import { fieldExample } from '../field/Field.stories.js'
import FieldComponent from '../field/Field.svelte'
import type { LabelProps } from './types.js'

type LabelArgs = Pick<LabelProps, 'size' | 'disabled' | 'required'> & {
  label?: string
}

const args: LabelArgs = {
  label: '',
  size: 'medium',
  disabled: false,
  required: false,
}

const meta: Meta = {
  title: 'Components/Label',
  component: FieldComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
  },
  render({ label, size, disabled, required }: LabelArgs, context) {
    const fallback =
      context.globals.language === 'fa' ? 'نام فضای کاری' : 'Workspace name'
    const props = fieldExample({
      label: label?.trim() || fallback,
      size,
      disabled,
      required,
    })

    return { Component: context.component, props }
  },
}

export default meta

export const Label: StoryObj<LabelArgs> = {}
