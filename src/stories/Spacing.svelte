<script lang="ts">
  import Button from '../button/Button.svelte'

  let { persian }: { persian: boolean } = $props()

  const sizes = ['small', 'medium', 'large'] as const
</script>

<main
  class="grid w-72 max-w-full gap-controls rounded-card bg-surface-primary p-card text-foreground"
>
  <h1 class="text-title font-semibold">
    {persian ? 'فاصله و اندازه' : 'Spacing and sizing'}
  </h1>
  <p class="text-caption text-foreground-secondary">
    {persian
      ? 'حاشیهٔ داخلی ۱۶، فاصله ۸ و حداقل اندازهٔ هدف ۴۴ پیکسل'
      : '16 px padding · 8 px gap · 44 px minimum target'}
  </p>
  {#each sizes as size (size)}
    <div class="grid grid-cols-2 gap-controls">
      {#each ['save', 'cancel'] as action (action)}
        <div
          class="grid min-h-target min-w-target place-items-center bg-surface-secondary"
        >
          <Button
            {size}
            variant={action === 'save' ? 'primary' : 'outline'}
            fullWidth
          >
            {action === 'save'
              ? persian
                ? 'ذخیره'
                : 'Save'
              : persian
                ? 'انصراف'
                : 'Cancel'}
          </Button>
        </div>
      {/each}
    </div>
  {/each}
</main>
