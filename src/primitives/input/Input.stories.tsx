import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input as InputComponent } from './Input'

const meta = {
  id: 'primitives-input',
  title: 'Primitives',
  component: InputComponent,
  args: { 'size': 'default', 'disabled': false, 'aria-invalid': false },
  argTypes: {
    'size': {
      control: 'select',
      options: ['sm', 'default', 'lg'],
      description: 'Sets the email field height and padding.',
      table: {
        type: { summary: "'sm' | 'default' | 'lg'" },
        defaultValue: { summary: 'default' },
      },
    },
    'disabled': {
      control: 'boolean',
      description: 'Disables the email field.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
    'aria-invalid': {
      control: 'boolean',
      description: 'Marks the email field as invalid.',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: (args, { globals }) => {
    const persian = globals.language === 'fa'
    const search = persian ? 'جستجوی کارها' : 'Search tasks'

    return (
      <div className="flex w-80 max-w-full flex-col gap-3">
        <InputComponent
          {...args}
          type="email"
          dir="ltr"
          aria-label={persian ? 'ایمیل' : 'Email'}
          placeholder="you@example.com"
        />
        <InputComponent
          type="search"
          dir="auto"
          size="sm"
          aria-label={search}
          placeholder={search}
        />
        <InputComponent
          size="lg"
          dir="auto"
          aria-label={persian ? 'نام فضای کاری' : 'Workspace name'}
          defaultValue="Atlas Studio"
        />
        <InputComponent
          disabled
          dir="ltr"
          aria-label={persian ? 'نشانی فضای کاری' : 'Workspace address'}
          defaultValue="atlas.example.com"
        />
      </div>
    )
  },
} satisfies Meta<typeof InputComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Input: Story = {}
