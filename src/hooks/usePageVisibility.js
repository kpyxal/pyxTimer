import { useEffect } from 'react'

export function usePageVisibility(onVisible, onHidden) {
  useEffect(() => {
    const handler = () => {
      if (document.hidden) {
        onHidden?.()
      } else {
        onVisible?.()
      }
    }
    document.addEventListener('visibilitychange', handler)
    return () => document.removeEventListener('visibilitychange', handler)
  }, [onVisible, onHidden])
}
