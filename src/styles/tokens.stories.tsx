import type { ReactNode } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

const SURFACE_TOKENS = [
  { name: 'background', fill: 'bg-background', ink: 'text-foreground' },
  { name: 'card', fill: 'bg-card', ink: 'text-card-foreground' },
  { name: 'popover', fill: 'bg-popover', ink: 'text-popover-foreground' },
  { name: 'secondary', fill: 'bg-secondary', ink: 'text-secondary-foreground' },
  { name: 'muted', fill: 'bg-muted', ink: 'text-muted-foreground' },
  { name: 'accent', fill: 'bg-accent', ink: 'text-accent-foreground' },
] as const

const ACTION_TOKENS = [
  { name: 'primary', fill: 'bg-primary', ink: 'text-primary-foreground' },
  {
    name: 'destructive',
    fill: 'bg-destructive',
    ink: 'text-destructive-foreground',
  },
  { name: 'success', fill: 'bg-success', ink: 'text-success-foreground' },
  { name: 'warning', fill: 'bg-warning', ink: 'text-warning-foreground' },
  { name: 'info', fill: 'bg-info', ink: 'text-info-foreground' },
] as const

const CHART_TOKENS = [
  { name: 'chart-1', fill: 'bg-chart-1' },
  { name: 'chart-2', fill: 'bg-chart-2' },
  { name: 'chart-3', fill: 'bg-chart-3' },
  { name: 'chart-4', fill: 'bg-chart-4' },
  { name: 'chart-5', fill: 'bg-chart-5' },
] as const

const SERIES_TOKENS = [
  { name: 'series-1', fill: 'bg-series-1' },
  { name: 'series-2', fill: 'bg-series-2' },
  { name: 'series-3', fill: 'bg-series-3' },
  { name: 'series-4', fill: 'bg-series-4' },
  { name: 'series-5', fill: 'bg-series-5' },
] as const

const RADII = [
  { name: 'sm', utility: 'rounded-sm' },
  { name: 'md', utility: 'rounded-md' },
  { name: 'lg', utility: 'rounded-lg' },
  { name: 'xl', utility: 'rounded-xl' },
  { name: '2xl', utility: 'rounded-2xl' },
  { name: 'theme', utility: 'rounded-theme' },
] as const

function TokenGroup({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="grid gap-3">
      <h2 className="text-sm font-medium">{title}</h2>
      {children}
    </section>
  )
}

function ColorTokenGrid({
  tokens,
}: {
  tokens: ReadonlyArray<{
    name: string
    fill: string
    ink: string
  }>
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {tokens.map(token => {
        return (
          <div
            key={token.name}
            className={`grid min-h-20 content-between gap-2 rounded-lg p-3 ring-1 ring-border ${token.fill} ${token.ink}`}
          >
            <span className="text-xs font-medium">{token.name}</span>
            <span className="text-xs opacity-75">bg-{token.name}</span>
          </div>
        )
      })}
    </div>
  )
}

function TokenStory() {
  return (
    <main className="grid w-full max-w-3xl gap-6 rounded-xl bg-background p-4 text-foreground sm:p-6">
      <header className="grid gap-1">
        <h1 className="text-lg font-semibold">Theme tokens</h1>
        <p className="text-sm text-muted-foreground">
          Use the toolbar to change the palette, neutral family, radius, or
          light and dark mode. Every sample reads the shared semantic tokens.
        </p>
      </header>

      <TokenGroup title="Surfaces and text">
        <ColorTokenGrid tokens={SURFACE_TOKENS} />
      </TokenGroup>

      <TokenGroup title="Actions and status">
        <ColorTokenGrid tokens={ACTION_TOKENS} />
        <p className="text-sm">
          Brand text uses <span className="text-primary-ink">primary ink</span>.
          Destructive links use{' '}
          <span className="text-destructive-ink">destructive ink</span>.
        </p>
      </TokenGroup>

      <TokenGroup title="Charts and series">
        <div className="grid grid-cols-5 gap-2">
          {CHART_TOKENS.map(token => {
            return (
              <div key={token.name} className="grid gap-1.5">
                <span className={`h-8 rounded-md ${token.fill}`} />
                <span className="text-caption text-muted-foreground">
                  {token.name}
                </span>
              </div>
            )
          })}
        </div>
        <div className="grid grid-cols-5 gap-2">
          {SERIES_TOKENS.map(token => {
            return (
              <div key={token.name} className="grid gap-1.5">
                <span className={`h-8 rounded-md ${token.fill}`} />
                <span className="text-caption text-muted-foreground">
                  {token.name}
                </span>
              </div>
            )
          })}
        </div>
      </TokenGroup>

      <TokenGroup title="Radius scale">
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {RADII.map(radius => {
            return (
              <div
                key={radius.name}
                className="grid justify-items-center gap-2"
              >
                <span
                  className={`grid size-12 place-items-center bg-primary text-primary-foreground ${radius.utility}`}
                  aria-hidden="true"
                />
                <span className="text-caption text-muted-foreground">
                  {radius.name}
                </span>
              </div>
            )
          })}
        </div>
      </TokenGroup>
    </main>
  )
}

const meta = {
  title: 'Foundations/Tokens',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Live previews for the semantic Tailwind tokens and the color, neutral family, and radius theme settings.',
      },
    },
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

export const Theme: Story = {
  render: function RenderThemeTokens() {
    return <TokenStory />
  },
}
