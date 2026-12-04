import { useEffect, useRef } from 'react'
import { initPage } from './effects'

/** Runs the shared page behaviours (reveal, counters, bars, scroll line…) on the page root. */
export function usePage<T extends HTMLElement = HTMLDivElement>(deps: unknown[] = []) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!ref.current) return
    return initPage(ref.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}
