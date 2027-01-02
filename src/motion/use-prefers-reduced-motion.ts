import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

function readPreference(): boolean {
  return (
    document.documentElement.dataset.motion === 'reduce' ||
    window.matchMedia(QUERY).matches
  )
}

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(QUERY)
  const observer = new MutationObserver(onChange)

  media.addEventListener('change', onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-motion'],
  })

  return () => {
    observer.disconnect()
    media.removeEventListener('change', onChange)
  }
}

function readServerPreference(): boolean {
  return false
}

/** Ndeko's motion preference hook extended to follow Dook's document setting. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, readPreference, readServerPreference)
}
