import { useSyncExternalStore } from 'react'

const noop = () => () => {}
/** false during prerender and the first client render, true afterwards. */
export const useMounted = () =>
  useSyncExternalStore(
    noop,
    () => true,
    () => false,
  )
