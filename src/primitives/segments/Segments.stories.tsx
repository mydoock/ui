import { DirectionProvider } from '@base-ui/react/direction-provider'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import { Segments as SegmentsComponent } from './Segments'
import type { SegmentsRootProps } from './Segments.types'

const segments = [
  { value: 'list', label: 'List' },
  { value: 'bars', label: 'Bars' },
  { value: 'change', label: 'Change' },
]

const persianLabels = new Map([
  ['list', 'فهرست'],
  ['bars', 'میله‌ها'],
  ['change', 'تغییر'],
])

type StoryArgs = Omit<SegmentsRootProps, 'children'>

const meta = {
  id: 'primitives-segments',
  title: 'Primitives',
  args: { value: 'list', label: 'View', onValueChange: fn() },
  argTypes: {
    value: {
      control: 'select',
      options: ['list', 'bars', 'change'],
      description: 'Selected segment value.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'list' } },
    },
    label: {
      control: 'text',
      description: 'Accessible name for the group.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'View' } },
    },
  },
  render: function Render(args, context) {
    const [, updateArgs] = useArgs<StoryArgs>()
    const persian = context.globals.language === 'fa'

    return (
      <DirectionProvider direction={persian ? 'rtl' : 'ltr'}>
        <SegmentsComponent.Root
          {...args}
          label={persian && args.label === 'View' ? 'نما' : args.label}
          onValueChange={value => {
            args.onValueChange(value)
            updateArgs({ value })
          }}
        >
          {segments.map(segment => {
            return (
              <SegmentsComponent.Item key={segment.value} value={segment.value}>
                <SegmentsComponent.Indicator />
                {persian ? persianLabels.get(segment.value) : segment.label}
              </SegmentsComponent.Item>
            )
          })}
        </SegmentsComponent.Root>
      </DirectionProvider>
    )
  },
} satisfies Meta<StoryArgs>

export default meta

type Story = StoryObj<typeof meta>

export const Segments: Story = {}
