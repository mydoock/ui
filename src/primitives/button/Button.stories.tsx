import type { Meta, StoryObj } from '@storybook/react-vite'
import { ArrowRight } from 'lucide-react'

import { Button as ButtonComponent } from './Button'

const meta = {
  title: 'Primitives',
  component: ButtonComponent,
  args: {
    children: 'Continue',
    disabled: false,
    size: 'default',
    variant: 'default',
  },
  argTypes: {
    children: {
      control: 'text',
      description:
        'Visible button content. Icon sizes use this label for their accessible name.',
      table: {
        category: 'Content',
        defaultValue: { summary: 'Continue' },
        type: { summary: 'ReactNode' },
      },
    },
    disabled: {
      control: 'boolean',
      description: 'Prevents activation and reduces the button opacity.',
      table: {
        category: 'Behavior',
        defaultValue: { summary: 'false' },
        type: { summary: 'boolean' },
      },
    },
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg', 'icon-sm', 'icon', 'icon-lg'],
      description:
        'Sets the button dimensions. Icon sizes replace the visible label with an arrow.',
      table: {
        category: 'Appearance',
        defaultValue: { summary: 'default' },
        type: {
          summary: 'sm | default | lg | icon-sm | icon | icon-lg',
        },
      },
    },
    variant: {
      control: 'select',
      options: [
        'default',
        'destructive',
        'outline',
        'secondary',
        'ghost',
        'link',
      ],
      description: 'Sets the visual treatment for the action.',
      table: {
        category: 'Appearance',
        defaultValue: { summary: 'default' },
        type: {
          summary: 'default | destructive | outline | secondary | ghost | link',
        },
      },
    },
  },
  render: ({ children, size, ...args }) => {
    const iconOnly = size?.startsWith('icon') ?? false

    return (
      <ButtonComponent
        {...args}
        aria-label={
          iconOnly
            ? typeof children === 'string'
              ? children
              : 'Continue'
            : undefined
        }
        size={size}
      >
        {iconOnly ? <ArrowRight aria-hidden="true" /> : children}
      </ButtonComponent>
    )
  },
} satisfies Meta<typeof ButtonComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Button: Story = {}
