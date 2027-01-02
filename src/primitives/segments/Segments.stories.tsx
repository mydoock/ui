import { DirectionProvider } from '@base-ui/react/direction-provider'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useArgs } from 'storybook/preview-api'
import { fn } from 'storybook/test'

import { Segments as SegmentsComponent } from './Segments'
import type { SegmentsProps } from './Segments.types'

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

const meta = {
  id: 'primitives-segments',
  title: 'Primitives',
  component: SegmentsComponent,
  args: { value: 'list', segments, label: 'View', onValueChange: fn() },
  argTypes: {
    value: {
      control: 'select',
      options: ['list', 'bars', 'change'],
      description: 'Selected segment value.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'list' } },
    },
    segments: {
      control: 'object',
      description:
        'Ordered options with a value, label and optional isDisabled flag.',
      table: {
        type: { summary: 'readonly Segment[]' },
        defaultValue: { summary: 'List, Bars, Change' },
      },
    },
    label: {
      control: 'text',
      description: 'Accessible name for the group.',
      table: { type: { summary: 'string' }, defaultValue: { summary: 'View' } },
    },
  },
  render: function Render(args, context) {
    const [, updateArgs] = useArgs<SegmentsProps>()
    const persian = context.globals.language === 'fa'

    return (
      <DirectionProvider direction={persian ? 'rtl' : 'ltr'}>
        <SegmentsComponent
          {...args}
          label={persian && args.label === 'View' ? 'نما' : args.label}
          segments={args.segments.map(segment => {
            const label = persian ? persianLabels.get(segment.value) : undefined

            return { ...segment, label: label ?? segment.label }
          })}
          onValueChange={value => {
            args.onValueChange(value)
            updateArgs({ value })
          }}
        />
      </DirectionProvider>
    )
  },
} satisfies Meta<typeof SegmentsComponent>

export default meta

type Story = StoryObj<typeof meta>

export const Segments: Story = {}
