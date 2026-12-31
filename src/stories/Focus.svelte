<script lang="ts">
  import { tick } from 'svelte'

  import Button from '../button/Button.svelte'
  import Checkbox from '../checkbox/Checkbox.svelte'

  let { persian }: { persian: boolean } = $props()

  const examples = [
    { id: 'calendar', en: 'Calendar', fa: 'تقویم' },
    { id: 'notes', en: 'Notes', fa: 'یادداشت‌ها' },
    { id: 'weather', en: 'Weather', fa: 'آب‌وهوا' },
  ]

  let items = $state([...examples])
  let heading: HTMLHeadingElement
  let pending = $state<string>()
  let cancel = $state<HTMLButtonElement | null>(null)
  let removed = $state<(typeof examples)[number]>()
  let numbered = $state(false)
  let opener: HTMLButtonElement
  let list: HTMLUListElement

  function dismiss(event: KeyboardEvent): void {
    if (
      pending &&
      event.key === 'Escape' &&
      !event.isComposing &&
      !event.defaultPrevented
    ) {
      event.stopPropagation()
      void close(false)
    }
  }

  async function ask(id: string, trigger: HTMLButtonElement): Promise<void> {
    opener = trigger
    pending = id
    await tick()
    cancel?.focus()
  }

  async function close(remove: boolean): Promise<void> {
    const index = items.findIndex(item => {
      return item.id === pending
    })

    if (remove) {
      removed = items.splice(index, 1)[0]
    }

    pending = undefined
    await tick()

    if (!remove) {
      opener.focus()
      return
    }

    const remaining = list.querySelectorAll('button')
    const target = remaining[index] ?? remaining[index - 1] ?? heading
    target.focus()
  }
</script>

<main
  class="grid w-80 max-w-full gap-controls rounded-card bg-surface-primary p-card text-foreground"
>
  <h1
    bind:this={heading}
    tabindex="-1"
    class="text-title font-semibold focus-visible:dook-focus"
  >
    {persian ? 'ابزارک‌ها' : 'Widgets'}
  </h1>
  <Checkbox
    bind:checked={numbered}
    label={persian ? 'شماره‌گذاری' : 'Number items'}
  />
  <ul bind:this={list} class="grid gap-controls">
    {#each items as item, index (item.id)}
      <li class="flex flex-wrap items-center justify-between gap-controls">
        <span>
          {#if numbered}
            {(index + 1).toLocaleString(persian ? 'fa' : 'en')}.&nbsp;
          {/if}{persian ? item.fa : item.en}
        </span>
        <Button
          onkeydown={dismiss}
          size="small"
          variant="outline"
          aria-label={persian ? 'حذف ' + item.fa : 'Remove ' + item.en}
          disabled={pending !== undefined && pending !== item.id}
          aria-expanded={pending === item.id}
          onclick={event => {
            if (pending === item.id) {
              void close(false)
            } else {
              void ask(item.id, event.currentTarget)
            }
          }}
        >
          {persian ? 'حذف' : 'Remove'}
        </Button>
        {#if pending === item.id}
          <div
            role="group"
            aria-label={
              persian ? 'تأیید حذف ' + item.fa : 'Confirm removal of ' + item.en
            }
            class="flex w-full flex-wrap gap-controls"
          >
            <Button
              bind:ref={cancel}
              onkeydown={dismiss}
              size="small"
              variant="secondary"
              onclick={() => {
                void close(false)
              }}
            >
              {persian ? 'انصراف' : 'Cancel'}
            </Button>
            <Button
              onkeydown={dismiss}
              size="small"
              variant="destructive"
              onclick={() => {
                void close(true)
              }}
            >
              {persian ? 'تأیید حذف' : 'Confirm removal'}
            </Button>
          </div>
        {/if}
      </li>
    {/each}
  </ul>
  {#if items.length === 0}
    <Button
      onclick={() => {
        removed = undefined
        items = [...examples]
        heading.focus()
      }}
    >
      {persian ? 'بازنشانی' : 'Reset'}
    </Button>
  {/if}
  <p role="status" class="sr-only">
    {#if removed}
      {persian ? removed.fa + ' حذف شد' : removed.en + ' removed'}
    {/if}
  </p>
</main>
