import { useState } from 'react'

import type { Meta, StoryObj } from '@storybook/react-vite'

import { languageAttributes } from './language'

interface Sample {
  title: string
  url: string
}

const meta = {
  title: 'Tokens/Bilingual',
  args: {
    title: 'راهنمای طراحی Dook ۲',
    url: 'https://example.org/design/guide?version=2',
  },
} satisfies Meta<Sample>

export default meta

export const SavedItem: StoryObj<Sample> = {
  render: function SavedItem({ title, url }, { globals }) {
    const [note, setNote] = useState('Review نسخه ۲ with Sara — 10:30.')
    const persian = globals.language === 'fa'
    const { lang, dir } = languageAttributes(persian ? 'fa' : 'en')
    const date = new Intl.DateTimeFormat(lang, {
      dateStyle: 'long',
      timeZone: 'UTC',
    }).format(new Date('2026-12-31'))
    const count = Array.from(new Intl.Segmenter(lang).segment(note)).length

    return (
      <main className="grid w-96 max-w-[calc(100vw-2rem)] gap-5 rounded-xl bg-card p-5 text-start text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04)] ring-1 ring-border wrap-anywhere">
        <header className="flex flex-wrap items-baseline gap-2 text-caption text-muted-foreground">
          <span>{persian ? 'ذخیره‌ها' : 'Saved'}</span>
          <time className="ms-auto" dateTime="2026-12-31">
            <bdi dir={dir}>{date}</bdi>
          </time>
        </header>
        <section className="grid min-w-0 gap-1 border-s-2 border-border ps-3">
          <h1 className="text-title text-balance font-semibold">
            <bdi dir="auto">
              {title || (persian ? 'بدون عنوان' : 'Untitled')}
            </bdi>
          </h1>
          <p className="text-muted-foreground">
            <bdi dir="ltr">{url}</bdi>
          </p>
        </section>
        <dl className="grid gap-2">
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{persian ? 'نویسنده' : 'Author'}</dt>
            <dd>
              <bdi dir="auto">Sara غفوری</bdi>
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{persian ? 'ایمیل' : 'Email'}</dt>
            <dd>
              <bdi dir="ltr">sara@example.org</bdi>
            </dd>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <dt>{persian ? 'شناسه' : 'Reference'}</dt>
            <dd>
              <bdi dir="ltr">DK-2048/A</bdi>
            </dd>
          </div>
        </dl>
        <label className="grid min-w-0 gap-2">
          {persian ? 'یادداشت' : 'Note'}
          <textarea
            dir="auto"
            rows={3}
            value={note}
            onChange={event => {
              setNote(event.target.value)
            }}
            className="w-full min-w-0 resize-y rounded-md bg-background px-2.5 py-2 text-start text-entry ring-1 ring-input [overflow-anchor:none] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </label>
        <footer className="flex flex-wrap justify-between gap-2 text-caption text-muted-foreground">
          <span>
            {persian ? 'تعداد نویسه‌ها' : 'Characters'} ·{' '}
            <bdi dir={dir}>{count.toLocaleString(lang)}</bdi>
          </span>
          <span>
            <bdi lang="en" dir="ltr">
              Dook
            </bdi>{' '}
            ·{' '}
            <kbd>
              <bdi dir="ltr">Ctrl + K</bdi>
            </kbd>
          </span>
        </footer>
      </main>
    )
  },
}
