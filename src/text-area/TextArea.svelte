<script module lang="ts">
  const sizes = {
    small: 'px-2 py-2 text-caption',
    medium: 'px-3 py-2 text-body',
    large: 'min-h-13 px-4 py-3 text-title',
  } as const
</script>

<script lang="ts">
  import { Textarea as BitsTextarea } from 'bits-ui'

  import type { TextAreaProps } from './types.js'

  const uid = $props.id()

  let {
    autoGrow = false,
    size = 'medium',
    dir = 'auto',
    rows = 3,
    maxRows = 8,
    maxlength,
    remainingLabel,
    value = $bindable(''),
    ref = $bindable(null),
    'aria-describedby': describedBy,
    'class': className,
    ...attributes
  }: TextAreaProps = $props()

  const countId = uid + '-remaining'

  const remaining = $derived(
    maxlength === undefined ? undefined : Math.max(0, maxlength - value.length),
  )

  const mergedDescribedBy = $derived.by(() => {
    const descriptions = new Set(describedBy?.match(/\S+/g))
    if (remaining !== undefined && remainingLabel) {
      descriptions.add(countId)
    }

    return [...descriptions].join(' ') || undefined
  })

  function resizeToContent(
    element: HTMLTextAreaElement,
    rowCount: number,
    maximumRows: number,
    draft: string,
  ): void {
    if (element.value !== draft) {
      element.value = draft
    }

    element.style.height = 'auto'

    const styles = getComputedStyle(element)
    const lineHeight = Number.parseFloat(styles.lineHeight)
    const padding =
      Number.parseFloat(styles.paddingTop) +
      Number.parseFloat(styles.paddingBottom)
    const borders =
      Number.parseFloat(styles.borderTopWidth) +
      Number.parseFloat(styles.borderBottomWidth)
    const maximumHeight =
      lineHeight * Math.max(rowCount, maximumRows) + padding + borders

    element.style.height = `${Math.min(element.scrollHeight, maximumHeight)}px`
    element.style.overflowY =
      element.scrollHeight > maximumHeight ? 'auto' : 'hidden'
  }

  $effect(() => {
    const element = ref

    if (!autoGrow) {
      if (element) {
        element.style.removeProperty('height')
        element.style.removeProperty('overflow-y')
      }

      return
    }

    if (element === null) {
      return
    }

    const textarea = element

    const rowCount = rows
    const maximumRows = maxRows
    resizeToContent(textarea, rowCount, maximumRows, textarea.value)

    let previousWidth = textarea.getBoundingClientRect().width
    const observer = new ResizeObserver(() => {
      const currentWidth = textarea.getBoundingClientRect().width
      if (currentWidth !== previousWidth) {
        previousWidth = currentWidth
        resizeToContent(textarea, rowCount, maximumRows, textarea.value)
      }
    })
    const languageObserver = new MutationObserver(() => {
      resizeToContent(textarea, rowCount, maximumRows, textarea.value)
    })
    function resizeForFont(): void {
      resizeToContent(textarea, rowCount, maximumRows, textarea.value)
    }

    observer.observe(textarea)
    languageObserver.observe(document.documentElement, {
      attributeFilter: ['dir', 'lang'],
      attributes: true,
    })
    document.fonts.addEventListener('loadingdone', resizeForFont)

    return () => {
      observer.disconnect()
      languageObserver.disconnect()
      document.fonts.removeEventListener('loadingdone', resizeForFont)
    }
  })

  $effect(() => {
    const element = ref
    if (autoGrow && element) {
      resizeToContent(element, rows, maxRows, value)
    }
  })
</script>

<div class="grid min-w-0 gap-1 text-start">
  <BitsTextarea.Root
    {...attributes}
    bind:ref
    bind:value
    {maxlength}
    {rows}
    {dir}
    aria-describedby={mergedDescribedBy}
    class={[
      'block w-full min-w-0 resize-none rounded-control border-0 bg-surface-secondary text-foreground',
      'placeholder:text-placeholder/(--input-placeholder-opacity) enabled:hover:placeholder:text-placeholder/[calc(var(--input-placeholder-opacity)+4%)]',
      'enabled:hover:bg-surface-tertiary disabled:cursor-not-allowed disabled:bg-interactive-disabled disabled:text-interactive-disabled-foreground',
      'outline-0 outline-transparent enabled:not-focus:aria-invalid:outline-1 enabled:not-focus:aria-invalid:outline-error/60 focus:outline-2 focus:outline-primary/60',
      'forced-colors:not-focus:outline-1 forced-colors:not-focus:outline-[CanvasText] forced-colors:focus:outline-[Highlight]',
      'dook-motion:transition-colors dook-motion:duration-(--motion-fast) dook-motion:ease-motion',
      size !== 'large' && 'min-h-target',
      sizes[size],
      className,
    ]}
  />
  {#if remaining !== undefined && remainingLabel && maxlength !== undefined}
    <output
      id={countId}
      aria-live="off"
      class="text-caption text-foreground-secondary"
    >
      {remainingLabel(remaining, maxlength)}
    </output>
  {/if}
</div>
