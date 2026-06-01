import { useEffect } from 'react'
import { useSettingsStore } from '../stores/settingsStore'

export function useTheme() {
  const theme = useSettingsStore((s) => s.theme)
  const updateSetting = useSettingsStore((s) => s.updateSetting)

  useEffect(() => {
    const root = document.documentElement
    const apply = (dark) => {
      if (dark) root.classList.add('dark')
      else root.classList.remove('dark')
    }

    if (theme === 'dark') {
      apply(true)
    } else if (theme === 'light') {
      apply(false)
    } else {
      const mq = window.matchMedia('(prefers-color-scheme: dark)')
      apply(mq.matches)
      const handler = (e) => apply(e.matches)
      mq.addEventListener('change', handler)
      return () => mq.removeEventListener('change', handler)
    }
  }, [theme])

  const setTheme = (t) => updateSetting('theme', t)

  return { theme, setTheme }
}
