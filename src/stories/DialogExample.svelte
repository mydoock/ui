<script lang="ts">
  import { Sliders } from '../lib/icons.js'
  import { Dialog } from '../lib/index.js'

  let {
    persian,
    title,
    content,
  }: { persian: boolean; title: string; content: string } = $props()
</script>

<Dialog
  title={title || (persian ? 'نمایش' : 'Appearance')}
  close={persian ? 'بستن' : 'Close'}
>
  {#snippet trigger()}
    <Sliders aria-hidden="true" strokeWidth={1.75} />
  {/snippet}
  <p>
    {content ||
      (persian
        ? 'برای بستن، کلید Escape را فشار دهید.'
        : 'Press Escape to close.')}
  </p>
</Dialog>
