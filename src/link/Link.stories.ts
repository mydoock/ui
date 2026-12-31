import { createRawSnippet } from 'svelte'

import type { Meta, StoryObj } from '@storybook/svelte-vite'

import LinkComponent from './Link.svelte'
import type { LinkProps } from './types.js'

type LinkArgs = Pick<LinkProps, 'size' | 'indicator'> & {
  label?: string
  newTab?: boolean
}

const args: LinkArgs = {
  label: '',
  size: 'medium',
  indicator: 'arrow',
  newTab: false,
}

const meta: Meta = {
  title: 'Components/Link',
  component: LinkComponent,
  parameters: { controls: { include: Object.keys(args) } },
  args,
  argTypes: {
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    indicator: {
      control: 'inline-radio',
      options: ['none', 'arrow', 'external'],
    },
    label: { control: 'text' },
    newTab: { control: 'boolean' },
  },
  render({ label, indicator, newTab, ...controls }: LinkArgs, context) {
    const persian = context.globals.language === 'fa'
    const content = label?.trim() || (persian ? 'بیشتر بدانید' : 'Learn more')
    const hint = persian ? 'در زبانهٔ جدید باز می‌شود' : 'opens in a new tab'

    const props: LinkProps = {
      ...controls,
      'href': 'https://example.com/',
      'target': newTab ? '_blank' : undefined,
      'indicator': newTab ? undefined : indicator,
      'aria-label': newTab ? `${content} (${hint})` : undefined,
      'class': 'max-w-[min(20rem,calc(100vw-2rem))]!',
      'children': createRawSnippet(() => {
        return {
          render() {
            return '<bdi></bdi>'
          },
          setup(element) {
            element.textContent = content
          },
        }
      }),
    }

    return { Component: context.component, props }
  },
}

export default meta

export const Link: StoryObj<LinkArgs> = {}
