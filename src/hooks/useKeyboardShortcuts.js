import { useEffect } from 'react'

export function useKeyboardShortcuts(activeTab, stopwatchStore, timerStore) {
  useEffect(() => {
    const handler = (e) => {
      // Ignore when typing in input fields
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return

      const key = e.key.toLowerCase()

      if (activeTab === 'stopwatch') {
        const { status, start, stop, reset, lap } = stopwatchStore
        if (key === ' ') {
          e.preventDefault()
          if (status === 'running') stop()
          else start()
        } else if (key === 'l' && status === 'running') {
          e.preventDefault()
          lap()
        } else if (key === 'r' && status !== 'running') {
          e.preventDefault()
          reset()
        }
      } else if (activeTab === 'timer') {
        const { status, start, pause, resume, stop, restart } = timerStore
        if (key === ' ') {
          e.preventDefault()
          if (status === 'idle') start()
          else if (status === 'running') pause()
          else if (status === 'paused') resume()
        } else if (key === 'r') {
          e.preventDefault()
          restart()
        } else if (key === 'escape') {
          e.preventDefault()
          stop()
        }
      }
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [activeTab, stopwatchStore, timerStore])
}
