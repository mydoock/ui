import { createRawSnippet, mount, unmount } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import Input from '../input/Input.svelte'
import FieldComponent from './Field.svelte'
import type { FieldControlProps, FieldProps } from './types.js'

type FieldArgs = Partial<
  Pick<
    FieldProps,
    'label' | 'size' | 'disabled' | 'required' | 'hint' | 'error'
  >
> & {
  showHint?: boolean
  showError?: boolean
}

// Keep one mounted input while Storybook updates the snippet arguments.
const input = createRawSnippet<[FieldControlProps]>(control => {
  return {
    render() {
      return '<div></div>'
    },
    setup(target) {
      const component = mount(Input, {
        target,
        props: {
          get 'id'() {
            return control().id
          },
          get 'size'() {
            return control().size
          },
          get 'required'() {
            return control().required
          },
          get 'disabled'() {
            return control().disabled
          },
          get 'aria-invalid'() {
            return control()['aria-invalid']
          },
          get 'aria-describedby'() {
            return control()['aria-describedby']
          },
        },
      })
      return () => {
        void unmount(component)
      }
    },
  }
})

export function fieldExample(props: Omit<FieldProps, 'children'>): FieldProps {
  return {
    ...props,
    class: 'w-[min(20rem,calc(100vw-2rem))]',
    children: input,
  }
}

const args: FieldArgs = {
  label: '',
  size: 'medium',
  disabled: false,
  required: true,
  hint: '',
  error: '',
  showHint: true,
  showError: false,
}

const meta: Meta = {
  title: 'Components/Field',
  component: FieldComponent,
  excludeStories: ['fieldExample'],
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: { control: 'text' },
    hint: { control: 'text' },
    error: { control: 'text' },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    showHint: { control: 'boolean' },
    showError: { control: 'boolean' },
  },
  render(
    { label, hint, error, showHint, showError, ...controls }: FieldArgs,
    context,
  ) {
    const persian = context.globals.language === 'fa'
    const props = fieldExample({
      ...controls,
      label: label?.trim() || (persian ? 'نام فضای کاری' : 'Workspace name'),
      hint: showHint
        ? hint?.trim() ||
          (persian
            ? 'نامی انتخاب کنید که به‌راحتی به یاد بیاورید.'
            : 'Choose a name you’ll remember.')
        : undefined,
      error: showError
        ? error?.trim() ||
          (persian
            ? 'این نام قبلاً استفاده شده است.'
            : 'This name is already in use.')
        : undefined,
    })

    return { Component: context.component, props }
  },
}

export default meta

export const Field: StoryObj<FieldArgs> = {}
