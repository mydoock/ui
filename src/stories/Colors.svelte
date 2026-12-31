<script lang="ts">
  import tokens from '../lib/tokens.css?raw'

  let { persian }: { persian: boolean } = $props()

  const groups = [
    ['surface', 'Surfaces', 'سطوح'],
    ['text', 'Text', 'متن'],
    ['border', 'Borders', 'حاشیه‌ها'],
    ['focus', 'Focus', 'تمرکز'],
    ['accent', 'Accent', 'تأکید'],
    ['status', 'Status', 'وضعیت'],
  ]

  const names = [...new Set(tokens.match(/--dook-color-[a-z-]+/g))]

  let copied = $state('')

  let failed = $state(false)

  async function copy(name: string) {
    try {
      await navigator.clipboard.writeText(name)
      copied = name
      failed = false
    } catch {
      copied = name
      failed = true
    }
  }
</script>

<main>
  <h1>{persian ? 'رنگ‌ها' : 'Color tokens'}</h1>
  <p role="status">
    {#if copied}
      {failed
        ? persian
          ? 'کپی دستی'
          : 'Copy manually'
        : persian
          ? 'کپی شد'
          : 'Copied'}
      <bdi>{copied}</bdi>
    {:else}
      {persian
        ? 'برای کپی نام متغیر، رنگ را انتخاب کنید.'
        : 'Select a tile to copy its CSS variable name.'}
    {/if}
  </p>
  {#each groups as [group, english, farsi]}
    <section>
      <h2>{persian ? farsi : english}</h2>
      <div>
        {#each
          names.filter(name => {
            return name.startsWith('--dook-color-' + group + '-')
          }) as name
        }
          <button
            onclick={() => {
              void copy(name)
            }}
            title={name}
          >
            <span style:background={'var(' + name + ')'}></span>
            <code dir="ltr">{name.replace('--dook-color-', '')}</code>
          </button>
        {/each}
      </div>
    </section>
  {/each}
</main>

<style>
  main {
    max-inline-size: 68rem;
    margin-inline: auto;
    padding: clamp(1rem, 5vw, 4rem);
  }
  h1 {
    font-size: 2rem;
    font-weight: 700;
  }
  p {
    color: var(--dook-color-text-secondary);
    overflow-wrap: anywhere;
    position: sticky;
    inset-block-start: 0;
    background: var(--dook-color-surface-page);
    padding-block: 0.5rem;
  }
  h2 {
    font-size: 1.2rem;
    font-weight: 600;
    margin-block: 1.5rem 0.5rem;
  }
  div {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
    gap: 1rem;
  }
  button {
    cursor: pointer;
    text-align: start;
    border-radius: 12px;
    background: var(--dook-color-surface-default);
    overflow: hidden;
  }
  span {
    display: block;
    block-size: 6rem;
    box-shadow: inset 0 0 0 1px #8883;
  }
  code {
    display: block;
    padding: 0.75rem;
    font-size: 0.85rem;
  }
</style>
