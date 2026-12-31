<script lang="ts">
  import type { Snippet } from 'svelte'

  import { Dialog } from 'bits-ui'
  import { tv } from 'tailwind-variants'

  let {
    title,
    close,
    closeIcon,
    trigger,
    children,
    open = $bindable(false),
  }: {
    title: string
    close: string
    closeIcon?: Snippet
    trigger: Snippet
    children: Snippet
    open?: boolean
  } = $props()

  const { action, panel, header } = tv({
    slots: {
      action:
        'dook-control dook-quiet inline-flex items-center justify-center rounded-full',
      panel: 'dook-panel fixed grid gap-4 p-6',
      header: 'flex items-center justify-between gap-2',
    },
  })()
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger class={action()} aria-label={title}>
    {@render trigger()}
  </Dialog.Trigger>

  <Dialog.Portal>
    <Dialog.Overlay class="fixed inset-0 bg-surface-veil" />

    <Dialog.Content class={panel()} aria-describedby={undefined}>
      <div class={header()}>
        <Dialog.Title>{title}</Dialog.Title>

        <Dialog.Close class={action()} aria-label={close}>
          {#if closeIcon}
            {@render closeIcon()}
          {:else}
            <span aria-hidden="true">×</span>
          {/if}
        </Dialog.Close>
      </div>

      {@render children()}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
