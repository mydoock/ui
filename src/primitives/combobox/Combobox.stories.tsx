import type { Meta, StoryObj } from '@storybook/react-vite'

import { icon } from '../../utils/icon'
import { Label } from '../label/Label'
import { Combobox as Picker } from './Combobox'

const projects = [
  'Website redesign',
  'Mobile app',
  'Brand refresh',
  'Billing migration',
  'Help center',
  'Onboarding flow',
]
const labels = [
  'Design',
  'Bug',
  'Docs',
  'Research',
  'Performance',
  'Accessibility',
]

const meta = {
  id: 'primitives-combobox',
  title: 'Primitives',
  component: Picker.Root,
  parameters: { layout: 'centered' },
  args: { disabled: false },
  argTypes: {
    disabled: {
      description: 'Disables both pickers.',
      control: 'boolean',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'false' },
      },
    },
  },
  render: ({ disabled }, { globals }) => {
    const fa = globals.language === 'fa'
    const project = fa ? 'پروژه' : 'Project'
    const tags = fa ? 'برچسب‌ها' : 'Labels'
    const empty = fa ? 'نتیجه‌ای یافت نشد' : 'No results'
    return (
      <div className="flex w-80 max-w-full flex-col gap-5">
        <Picker.Root items={projects} disabled={disabled}>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="project">{project}</Label>
            <Picker.SelectTrigger
              id="project"
              placeholder={fa ? 'انتخاب پروژه' : 'Pick a project'}
            />
          </div>
          <Picker.Content>
            <div className="flex items-center gap-1 px-2 pb-2 pt-1">
              <icon.Search className="size-4 text-muted-foreground" />
              <Picker.Input
                aria-label={project}
                placeholder={fa ? 'جستجوی پروژه‌ها' : 'Search projects'}
              />
            </div>
            <Picker.Empty>{empty}</Picker.Empty>
            <Picker.List>
              {(item: string) => {
                return (
                  <Picker.Item key={item} value={item}>
                    {item}
                  </Picker.Item>
                )
              }}
            </Picker.List>
          </Picker.Content>
        </Picker.Root>
        <Picker.Root
          items={labels}
          multiple
          defaultValue={['Design', 'Docs']}
          disabled={disabled}
        >
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="labels">{tags}</Label>
            <Picker.InputGroup>
              <Picker.Chips>
                <Picker.Value>
                  {(selected: string[]) => {
                    return selected.map(item => {
                      return (
                        <Picker.Chip key={item}>
                          {item}
                          <Picker.ChipRemove
                            aria-label={fa ? 'حذف ' + item : 'Remove ' + item}
                          />
                        </Picker.Chip>
                      )
                    })
                  }}
                </Picker.Value>
                <Picker.Input id="labels" />
              </Picker.Chips>
            </Picker.InputGroup>
          </div>
          <Picker.Content>
            <Picker.Empty>{empty}</Picker.Empty>
            <Picker.List>
              {(item: string) => {
                return (
                  <Picker.Item key={item} value={item}>
                    {item}
                  </Picker.Item>
                )
              }}
            </Picker.List>
          </Picker.Content>
        </Picker.Root>
      </div>
    )
  },
} satisfies Meta<typeof Picker.Root>

export default meta
export const Combobox: StoryObj<typeof meta> = {}
