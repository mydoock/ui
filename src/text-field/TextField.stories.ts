import type { HTMLInputAttributes } from 'svelte/elements'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import TextFieldComponent from './TextField.svelte'
import type { TextFieldSize, TextFieldType } from './types.js'

interface TextFieldArgs {
  error?: string
  hint?: string
  inputmode?: HTMLInputAttributes['inputmode']
  label?: string
  name?: string
  readonly?: boolean
  size?: TextFieldSize
  disabled?: boolean
  required?: boolean
  autocomplete?: string
  showError?: boolean
  showHint?: boolean
  type?: TextFieldType
}

const args: TextFieldArgs = {
  type: 'text',
  size: 'medium',
  disabled: false,
  required: true,
  name: '',
  autocomplete: '',
  inputmode: undefined,
  readonly: false,
  label: '',
  hint: '',
  error: '',
  showHint: true,
  showError: false,
}

const meta: Meta = {
  title: 'Components/TextField',
  component: TextFieldComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'search', 'tel', 'url'],
    },
    autocomplete: { control: 'text' },
    name: { control: 'text' },
    inputmode: {
      control: 'select',
      options: [undefined, 'text', 'email', 'numeric', 'tel', 'url'],
    },
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    readonly: { control: 'boolean' },
    showHint: { control: 'boolean' },
    showError: { control: 'boolean' },
  },
  render(
    {
      label,
      hint,
      error,
      showHint,
      showError,
      type = 'text',
      ...controls
    }: TextFieldArgs,
    context,
  ) {
    const persian = context.globals.language === 'fa'
    const localizedLabel =
      label?.trim() ||
      (type === 'password'
        ? persian
          ? 'گذرواژه'
          : 'Password'
        : persian
          ? 'نام فضای کاری'
          : 'Workspace name')
    const props = {
      ...controls,
      label: localizedLabel,
      hint: showHint
        ? hint?.trim() ||
          (persian
            ? 'گذرواژه‌ای انتخاب کنید که بتوانید به یاد بیاورید.'
            : 'Choose a password you can remember.')
        : undefined,
      error: showError
        ? error?.trim() ||
          (persian
            ? 'گذرواژه باید دست‌کم ۱۲ نویسه داشته باشد.'
            : 'Use at least 12 characters for this password.')
        : undefined,
      class: 'w-[min(24rem,calc(100vw-2rem))]',
    }

    if (type === 'password') {
      return {
        Component: context.component,
        props: {
          ...props,
          type,
          passwordToggleLabels: {
            show: persian ? 'نمایش گذرواژه' : 'Show password',
            hide: persian ? 'پنهان کردن گذرواژه' : 'Hide password',
          },
        },
      }
    }

    return {
      Component: context.component,
      props: { ...props, type },
    }
  },
}

export default meta

export const TextField: StoryObj<TextFieldArgs> = {}
