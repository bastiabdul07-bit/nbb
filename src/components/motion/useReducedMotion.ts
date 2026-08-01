'use client'

import { useCallback, useSyncExternalStore } from 'react'

/**
 * Subscribes to a media query.
 *
 * `useSyncExternalStore` is the right primitive here: matchMedia is an external
 * store, and the server snapshot lets the static export prerender a stable value
 * instead of setting state in an effect after mount.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onChange)
      return () => mq.removeEventListener('change', onChange)
    },
    [query]
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    // Prerender assumes full motion on a coarse pointer, then corrects on the
    // client. Erring this way means no desktop-only effect is ever baked into
    // the static HTML.
    () => false
  )
}

/**
 * The site's motion kill-switch. Every animated component checks this and
 * collapses to a plain fade when the OS asks for reduced motion.
 */
export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

/** True only on devices with a real pointer — gates the cursor and tilt effects. */
export function useFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
