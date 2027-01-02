import { useSyncExternalStore } from 'react'

const reducedMotionQuery = '(prefers-reduced-motion: reduce)'

function subscribeToMotion(update: () => void): () => void {
  const media = window.matchMedia(reducedMotionQuery)
  const observer = new MutationObserver(update)

  observer.observe(document.documentElement, {
    attributeFilter: ['data-motion'],
  })
  media.addEventListener('change', update)

  return () => {
    observer.disconnect()
    media.removeEventListener('change', update)
  }
}

function reduceMotion(): boolean {
  return (
    document.documentElement.dataset.motion === 'reduce' ||
    window.matchMedia(reducedMotionQuery).matches
  )
}

function serverMotion(): boolean {
  return true
}

export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribeToMotion, reduceMotion, serverMotion)
}
