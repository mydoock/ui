import { createRawSnippet } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'
import { useMemo } from 'storybook/preview-api'

import LabelComponent from './Label.svelte'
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
  component: LabelComponent,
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
    const input = useMemo(() => {
      const control = document.createElement('input')
      control.id = `workspace-name-${crypto.randomUUID()}`
      control.dir = 'auto'
      control.className =
        'mt-controls block w-[min(20rem,calc(100vw-2rem))] min-h-target rounded-control border border-border-default bg-surface-primary px-3 text-foreground focus-visible:dook-focus disabled:bg-surface-secondary'
      return control
    }, [])

    input.disabled = disabled ?? false
    input.required = required ?? false

    const props: LabelProps = {
      for: input.id,
      size,
      disabled,
      required,
      class: 'max-w-[min(20rem,calc(100vw-2rem))]!',
      children: createRawSnippet(() => {
        return {
          render() {
            return '<span></span>'
          },
          setup(element) {
            element.textContent = label?.trim() || fallback
            // The snippet is set up before its label joins the story DOM.
            queueMicrotask(() => {
              element.closest('label')?.after(input)
            })
            return () => {
              input.remove()
            }
          },
        }
      }),
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Label: StoryObj<LabelArgs> = {}
