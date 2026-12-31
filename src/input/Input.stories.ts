import type { Meta, StoryObj } from '@storybook/svelte-vite'

import InputComponent from './Input.svelte'
import type { InputProps } from './types.js'

type InputArgs = Pick<
  InputProps,
  'size' | 'disabled' | 'required' | 'type' | 'placeholder' | 'readonly'
> & { invalid?: boolean }

const args: InputArgs = {
  size: 'medium',
  type: 'text',
  disabled: false,
  required: false,
  readonly: false,
  invalid: false,
  placeholder: '',
}

const meta: Meta = {
  title: 'Components/Input',
  component: InputComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url'],
    },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    readonly: { control: 'boolean' },
    invalid: { control: 'boolean' },
  },
  render({ invalid, placeholder, ...controls }: InputArgs, context) {
    const label =
      context.globals.language === 'fa' ? 'نام فضای کاری' : 'Workspace name'
    const props: InputProps = {
      ...controls,
      'placeholder': placeholder?.trim() || label,
      'aria-label': label,
      'aria-invalid': invalid || undefined,
      'class': 'w-[min(20rem,calc(100vw-2rem))]!',
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Input: StoryObj<InputArgs> = {}
