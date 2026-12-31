<script lang="ts">
  import { Bookmark } from '@lucide/svelte'

  import Icon from '../icon/Icon.svelte'

  let {
    persian,
    title,
    url,
  }: { persian: boolean; title: string; url: string } = $props()

  const locale = $derived(persian ? 'fa-IR' : 'en-US')
  const saved = new Date('2026-12-31T12:00:00Z')
  const date = $derived(
    saved.toLocaleDateString(locale, { dateStyle: 'long', timeZone: 'UTC' }),
  )
  let draft = $state('Review نسخه ۲ with Sara — 10:30.')
</script>

<main
  class="grid w-96 max-w-[calc(100vw-2rem)] gap-4 rounded-card bg-surface-primary p-card text-start text-foreground shadow-widget wrap-anywhere"
>
  <header class="flex items-center gap-controls text-foreground-secondary">
    <Icon glyph={Bookmark} />
    <span>{persian ? 'ذخیره‌ها' : 'Saved'}</span>
    <time class="ms-auto text-caption" datetime="2026-12-31">
      <bdi dir={persian ? 'rtl' : 'ltr'}>{date}</bdi>
    </time>
  </header>
  <div class="grid min-w-0 gap-1 border-s-2 border-border-strong ps-3">
    <h1 class="text-section font-semibold">
      <bdi dir="auto">{title || (persian ? 'بدون عنوان' : 'Untitled')}</bdi>
    </h1>
    <p class="text-foreground-secondary">
      <bdi dir="ltr">{url}</bdi>
    </p>
  </div>
  <dl class="grid gap-controls">
    <div class="flex flex-wrap justify-between gap-controls">
      <dt class="text-foreground-secondary">
        {persian ? 'نویسنده' : 'Author'}
      </dt>
      <dd><bdi dir="auto">Sara رضایی</bdi></dd>
    </div>
    <div class="flex flex-wrap justify-between gap-controls">
      <dt class="text-foreground-secondary">{persian ? 'ایمیل' : 'Email'}</dt>
      <dd><bdi dir="ltr">sara@example.org</bdi></dd>
    </div>
    <div class="flex flex-wrap justify-between gap-controls">
      <dt class="text-foreground-secondary">
        {persian ? 'شناسه' : 'Reference'}
      </dt>
      <dd><bdi dir="ltr">DK-2048/A</bdi></dd>
    </div>
  </dl>
  <label class="grid min-w-0 gap-controls">
    <span class="font-semibold">{persian ? 'یادداشت' : 'Note'}</span>
    <textarea
      dir="auto"
      bind:value={draft}
      rows="3"
      class="min-w-0 w-full resize-y [overflow-anchor:none] rounded-control border border-border-strong bg-surface-primary p-3 text-start text-input focus-visible:dook-focus"
    ></textarea>
  </label>
  <footer
    class="flex flex-wrap justify-between gap-controls text-caption text-foreground-secondary"
  >
    <span>
      {persian ? 'تعداد نویسه‌ها' : 'Characters'} ·
      <bdi>{Array.from(draft).length.toLocaleString(locale)}</bdi>
    </span>
    <span>
      <bdi lang="en" dir="ltr">Dook</bdi> ·
      <kbd><bdi dir="ltr">Ctrl + K</bdi></kbd>
    </span>
  </footer>
</main>
