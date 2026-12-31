import { createRawSnippet, type Snippet } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import ButtonComponent from './Button.svelte'
import type { ButtonProps } from './types.js'

type ButtonArgs = Pick<
  ButtonProps,
  'variant' | 'size' | 'loading' | 'disabled' | 'fullWidth'
> & {
  label?: string
  icon?: 'none' | 'leading' | 'trailing' | 'both' | 'only'
}

function symbol(path: string): Snippet {
  return createRawSnippet(() => {
    return {
      render() {
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${path}"/></svg>`
      },
    }
  })
}

const plus = symbol('M5 12h14M12 5v14')

const forward = symbol('M9 5l7 7-7 7')

const back = symbol('M15 5l-7 7 7 7')

function text(content: string): Snippet {
  return createRawSnippet(() => {
    return {
      render() {
        return '<span></span>'
      },
      setup(element) {
        element.textContent = content
      },
    }
  })
}

const args: ButtonArgs = {
  label: '',
  icon: 'none',
  variant: 'primary',
  size: 'medium',
  loading: false,
  disabled: false,
  fullWidth: false,
}

const meta: Meta = {
  title: 'Components/Button',
  component: ButtonComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'destructive'],
    },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    label: {
      control: 'text',
      description:
        'Leave blank for the localized label. Names the button in icon-only mode.',
    },
    icon: {
      control: { type: 'select', labels: { only: 'Icon only' } },
      options: ['none', 'leading', 'trailing', 'both', 'only'],
    },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
  render({ label, icon, ...controls }: ButtonArgs, context) {
    const persian = context.globals.language === 'fa'
    const content = label?.trim() || (persian ? 'ادامه' : 'Continue')
    const arrow = persian ? back : forward

    const props: ButtonProps = {
      ...controls,
      class: [
        'max-w-[min(20rem,calc(100vw-2rem))]!',
        controls.fullWidth && 'min-w-[min(20rem,calc(100vw-2rem))]',
      ],
      leading: icon === 'leading' || icon === 'both' ? plus : undefined,
      trailing: icon === 'trailing' || icon === 'both' ? arrow : undefined,
      ...(icon === 'only'
        ? { 'iconOnly': true, 'aria-label': content, 'children': arrow }
        : { children: text(content) }),
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Button: StoryObj<ButtonArgs> = {}
