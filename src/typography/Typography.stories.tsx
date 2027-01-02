import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = { title: 'Tokens/Typography' } satisfies Meta

export default meta

export const Scale: StoryObj<typeof meta> = {
  render: (_, { globals }) => {
    const persian = globals.language === 'fa'

    return (
      <article className="grid max-w-md gap-4 wrap-anywhere">
        <h1 className="text-heading text-balance font-semibold">
          {persian ? 'فضای کار من' : 'My workspace'}
        </h1>
        <h2 className="text-section text-balance font-semibold">
          {persian ? 'ذخیره‌های اخیر' : 'Recent saves'}
        </h2>
        <p className="text-entry">
          {persian ? 'جست‌وجو در دوک' : 'Search Dook'}
        </p>
        <h3 className="text-title text-balance font-semibold">
          {persian ? 'یادداشت‌های طراحی' : 'Design notes'}
        </h3>
        <p className="text-body">
          {persian ? 'راهنمای نوشتن در ' : 'Writing in '}
          <bdi lang={persian ? 'en' : 'fa'}>{persian ? 'Dook' : 'دوک'}</bdi>
        </p>
        <p className="text-caption text-muted-foreground">
          {persian ? 'امروز، ساعت ۱۰:۳۰' : 'Today at 10:30'}
        </p>
      </article>
    )
  },
}
