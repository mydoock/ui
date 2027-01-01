import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = { title: 'Tooling/Preview' } satisfies Meta

export default meta

export const Environment: StoryObj = {
  render: (_, context) => {
    return (
      <main className="grid p-4">
        <h1>{context.globals.language === 'fa' ? 'دوک' : 'Dook UI'}</h1>
      </main>
    )
  },
}
