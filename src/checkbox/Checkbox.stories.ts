import type { Meta, StoryObj } from '@storybook/svelte-vite'
import { useArgs } from 'storybook/preview-api'

import CheckboxComponent from './Checkbox.svelte'
import type { CheckboxProps } from './types.js'

type CheckboxArgs = Pick<
  CheckboxProps,
  | 'size'
  | 'label'
  | 'description'
  | 'checked'
  | 'indeterminate'
  | 'disabled'
  | 'required'
  | 'readonly'
  | 'name'
>

const args: CheckboxArgs = {
  label: '',
  description: '',
  size: 'medium',
  checked: false,
  indeterminate: false,
  disabled: false,
  required: false,
  readonly: false,
  name: 'remember',
}

const meta: Meta = {
  title: 'Components/Checkbox',
  component: CheckboxComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: {
      control: 'text',
      description: 'Leave blank for the localized label.',
    },
    description: { control: 'text' },
    name: { control: 'text' },
    checked: { control: 'boolean' },
    indeterminate: { control: 'boolean' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    readonly: { control: 'boolean' },
  },
  render({ label, ...controls }: CheckboxArgs, context) {
    const [, updateArgs] = useArgs<CheckboxArgs>()
    const props: CheckboxProps = {
      ...controls,
      label:
        label?.trim() ||
        (context.globals.language === 'fa'
          ? 'مرا به خاطر بسپار'
          : 'Remember me'),
      class: 'max-w-[min(20rem,calc(100vw-2rem))]!',
      onCheckedChange(checked) {
        updateArgs({ checked })
      },
      onIndeterminateChange(indeterminate) {
        updateArgs({ indeterminate })
      },
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Checkbox: StoryObj<CheckboxArgs> = {}
