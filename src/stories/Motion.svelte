<script lang="ts">
  import Checkbox from '../checkbox/Checkbox.svelte'

  let { persian }: { persian: boolean } = $props()

  let track: HTMLDivElement
  let indicator: HTMLSpanElement
  let selected = $state(0)

  function position(target: HTMLElement, snap: boolean): void {
    const left = target.offsetLeft
    const width = target.offsetWidth

    indicator.style.translate = left + 'px'
    indicator.style.width = width + 'px'

    if (snap) {
      for (const animation of indicator.getAnimations()) {
        animation.cancel()
      }
    }
  }

  $effect(() => {
    const choices = track.querySelectorAll('button')
    function snap(): void {
      position(choices[selected], true)
    }

    const observer = new ResizeObserver(snap)
    const direction = new MutationObserver(snap)

    direction.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['dir'],
    })
    window.addEventListener('resize', snap)
    observer.observe(track)

    for (const choice of choices) {
      observer.observe(choice)
    }

    return () => {
      window.removeEventListener('resize', snap)
      direction.disconnect()
      observer.disconnect()
    }
  })
</script>

<main
  class="grid max-w-full gap-controls rounded-card bg-surface-primary p-card text-foreground"
>
  <h1 class="text-title font-semibold">{persian ? 'حرکت' : 'Motion'}</h1>
  <div
    bind:this={track}
    class="relative flex rounded-control bg-surface-secondary p-1"
    role="group"
    aria-label={persian ? 'بازهٔ زمانی' : 'Time range'}
  >
    <span
      bind:this={indicator}
      aria-hidden="true"
      class="pointer-events-none absolute inset-y-1 left-0 rounded-sm bg-accent-subtle dook-motion:transition-[translate,width] dook-motion:duration-(--motion-normal) dook-motion:ease-motion"
    ></span>
    {#each
      persian
        ? ['روز', 'هفته', 'ماه']
        : ['Day', 'Week', 'Month'] as label, index (index)
    }
      <button
        type="button"
        class="relative min-h-target min-w-target flex-auto rounded-sm px-3 text-body font-semibold aria-pressed:text-accent-subtle-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        aria-pressed={selected === index}
        onclick={event => {
          selected = index
          position(event.currentTarget, false)
        }}
      >
        {label}
      </button>
    {/each}
  </div>
  <Checkbox label={persian ? 'نمایش تعطیلات' : 'Show holidays'} />
</main>
