<script lang="ts">
  import primitives from '../styles/primitives.css?raw'
  import semantics from '../styles/semantics.css?raw'

  let { persian }: { persian: boolean } = $props()

  const titles = new Map([
    ['surface', 'سطوح'],
    ['text', 'متن'],
    ['border', 'حاشیه‌ها'],
    ['focus', 'تمرکز'],
    ['accent', 'تأکید'],
    ['status', 'وضعیت'],
    ['sand', 'ماسه‌ای'],
    ['neutral', 'خنثی'],
    ['navy', 'سرمه‌ای'],
    ['clay', 'سفالی'],
    ['teal', 'سبزآبی'],
    ['gold', 'طلایی'],
    ['red', 'قرمز'],
    ['blue', 'آبی'],
  ])

  const palettes = {
    semantic: [...new Set(semantics.match(/--dook-color-[a-z-]+(?=:)/g))],
    primitive: [...new Set(primitives.match(/--primitive-[a-z0-9-]+(?=:)/g))],
  }

  let tier = $state<keyof typeof palettes>('primitive')

  let query = $state('')

  let copied = $state('')

  let failed = $state(false)

  let visible = $derived(
    palettes[tier].filter(name => {
      return name.includes(query.trim().toLowerCase())
    }),
  )

  let groups = $derived.by(() => {
    const result = new Map<string, string[]>()

    for (const name of visible) {
      const family = shortName(name).split('-')[0]
      const entries = result.get(family) ?? []

      entries.push(name)
      result.set(family, entries)
    }

    return result
  })

  function shortName(name: string) {
    return name.replace(/^--(?:primitive|dook-color)-/, '')
  }

  async function copy(name: string) {
    try {
      await navigator.clipboard.writeText(name)
      failed = false
    } catch {
      failed = true
    }

    copied = name
  }
</script>

<main>
  <h1>{persian ? 'رنگ‌ها' : 'Color tokens'}</h1>
  <div class="tools">
    <button
      aria-pressed={tier === 'primitive'}
      onclick={() => {
        tier = 'primitive'
      }}
    >
      {persian ? 'پایه' : 'Primitive'}
    </button>
    <button
      aria-pressed={tier === 'semantic'}
      onclick={() => {
        tier = 'semantic'
      }}
    >
      {persian ? 'معنایی' : 'Semantic'}
    </button>
    <label>
      {persian ? 'جستجوی رنگ' : 'Find a token'}<input
        type="search"
        bind:value={query}
        dir="auto"
      />
    </label>
  </div>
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
  {#each groups as [group, entries]}
    <section>
      <h2>
        {persian ? (titles.get(group) ?? group) : group}
        <small>{entries.length.toLocaleString(persian ? 'fa' : 'en')}</small>
      </h2>
      <div class="tiles">
        {#each entries as name}
          <button
            onclick={() => {
              void copy(name)
            }}
            title={name}
          >
            <span style:background={'var(' + name + ')'}></span>
            <code dir="ltr">{shortName(name)}</code>
          </button>
        {/each}
      </div>
    </section>
  {:else}
    <p>{persian ? 'رنگی پیدا نشد' : 'No matching colors'}</p>
  {/each}
</main>

<style>
  main {
    max-inline-size: 74rem;
    margin-inline: auto;
    padding: clamp(1rem, 5vw, 4rem);
  }

  h1 {
    font-size: 2rem;
    font-weight: 700;
  }

  .tools {
    display: flex;
    align-items: end;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-block: 1rem;
  }

  label {
    flex: 1 1 14rem;
    display: grid;
    gap: 0.25rem;
  }

  .tools button,
  input {
    min-height: 44px;
    padding-inline: 1rem;
    border: 1px solid var(--dook-color-border-default);
    border-radius: 12px;
  }

  button[aria-pressed='true'] {
    background: var(--dook-color-accent-strong);
    color: var(--dook-color-accent-on-strong);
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
    text-transform: capitalize;
  }

  small {
    color: var(--dook-color-text-secondary);
    margin-inline-start: 0.5rem;
  }

  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
    gap: 0.5rem;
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
    block-size: 5rem;
    box-shadow: inset 0 0 0 1px var(--dook-color-border-subtle);
  }

  code {
    display: block;
    padding: 0.75rem;
    font-size: 0.81rem;
  }
</style>
