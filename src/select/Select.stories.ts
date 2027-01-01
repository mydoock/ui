import type { Meta, StoryObj } from '@storybook/svelte-vite'

import { Select as SelectComponent, type SelectProps } from '../index.js'

type SelectArgs = Pick<SelectProps, 'size' | 'disabled' | 'required'> & {
  label?: string
  placeholder?: string
  invalid?: boolean
}

const args: SelectArgs = {
  size: 'medium',
  disabled: false,
  required: true,
  invalid: false,
  label: '',
  placeholder: '',
}

const meta: Meta = {
  title: 'Components/Select',
  component: SelectComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    disabled: { control: 'boolean' },
    required: { control: 'boolean' },
    invalid: { control: 'boolean' },
    label: { control: 'text' },
    placeholder: { control: 'text' },
  },
  render({ label, placeholder, invalid, ...controls }: SelectArgs, context) {
    const persian = context.globals.language === 'fa'

    return {
      Component: context.component,
      props: {
        ...controls,
        'aria-label': label || (persian ? 'فضای کاری' : 'Workspace'),
        'aria-invalid': invalid,
        'placeholder':
          placeholder ||
          (persian ? 'فضای کاری را انتخاب کنید' : 'Choose a workspace'),
        'class': 'w-[min(20rem,calc(100vw-2rem))]!',
        'name': 'workspace',
        'options': [
          { value: 'personal', label: persian ? 'شخصی' : 'Personal' },
          {
            value: 'shared',
            label: persian ? 'مشترک' : 'Shared',
            disabled: true,
          },
          { value: 'work', label: persian ? 'کاری' : 'Work' },
          { value: 'design', label: persian ? 'طراحی Dook' : 'Dook design' },
        ],
      },
    }
  },
}

export default meta

export const Select: StoryObj<SelectArgs> = {}
