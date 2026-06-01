import { useState } from 'react'
import { X, Volume2, Bell, Monitor, Timer, Clock, Database, Sun, Moon, Laptop } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { SoundSettings } from './SoundSettings'
import { DisplaySettings } from './DisplaySettings'
import { TimerSettings } from './TimerSettings'
import { StopwatchSettings } from './StopwatchSettings'
import { NotificationSettings } from './NotificationSettings'
import { DataManagement } from './DataManagement'
import { useSettingsStore } from '../../stores/settingsStore'

const sections = [
  { id: 'sound', label: 'Sound', Icon: Volume2, Component: SoundSettings },
  { id: 'notifications', label: 'Notifications', Icon: Bell, Component: NotificationSettings },
  { id: 'display', label: 'Display', Icon: Monitor, Component: DisplaySettings },
  { id: 'timer', label: 'Timer', Icon: Timer, Component: TimerSettings },
  { id: 'stopwatch', label: 'Stopwatch', Icon: Clock, Component: StopwatchSettings },
  { id: 'data', label: 'Data', Icon: Database, Component: DataManagement },
]

const themeOptions = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Laptop },
]

export function SettingsPanel({ isOpen, onClose, onToast }) {
  const [activeSection, setActiveSection] = useState('sound')
  const theme = useSettingsStore((s) => s.theme)
  const update = useSettingsStore((s) => s.updateSetting)

  const ActiveComponent = sections.find((s) => s.id === activeSection)?.Component

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
            onClick={onClose}
          />
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm bg-white dark:bg-slate-900 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Settings</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-xl btn btn-ghost text-slate-500"
                aria-label="Close settings"
              >
                <X size={20} />
              </button>
            </div>

            {/* Theme row */}
            <div className="px-5 py-3 border-b border-slate-100 dark:border-slate-800">
              <p className="label mb-2">Theme</p>
              <div className="flex gap-2">
                {themeOptions.map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    onClick={() => update('theme', value)}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-sm font-medium border transition-colors ${
                      theme === value
                        ? 'bg-indigo-500 text-white border-indigo-500'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-indigo-400'
                    }`}
                  >
                    <Icon size={14} /> {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sidebar + Content */}
            <div className="flex flex-1 overflow-hidden">
              {/* Section nav */}
              <nav className="w-36 shrink-0 border-r border-slate-100 dark:border-slate-800 py-2 flex flex-col gap-0.5 overflow-y-auto">
                {sections.map(({ id, label, Icon }) => (
                  <button
                    key={id}
                    onClick={() => setActiveSection(id)}
                    className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors text-left w-full ${
                      activeSection === id
                        ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-r-2 border-indigo-500'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon size={15} />
                    {label}
                  </button>
                ))}
              </nav>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-5">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSection}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.15 }}
                  >
                    <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
                      {sections.find((s) => s.id === activeSection)?.label}
                    </h3>
                    {ActiveComponent && <ActiveComponent onToast={onToast} />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 text-center">
              <p className="text-xs text-slate-400 dark:text-slate-500">
                PyxTimer · <a href="https://github.com/pyxtimer" target="_blank" rel="noopener noreferrer" className="hover:text-indigo-500 transition-colors">pyxtimer</a> · Kpyxal Solutions LLP
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
