import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  const cycle = () => {
    if (theme === 'light') setTheme('dark')
    else if (theme === 'dark') setTheme('system')
    else setTheme('light')
  }

  const Icon = theme === 'light' ? Sun : theme === 'dark' ? Moon : Monitor
  const label = `Theme: ${theme}`

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={cycle}
      aria-label={label}
      title={label}
      className="p-2 rounded-xl btn btn-ghost text-slate-600 dark:text-slate-300"
    >
      <Icon size={20} />
    </motion.button>
  )
}
