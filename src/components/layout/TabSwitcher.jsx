import { motion } from 'framer-motion'
import { Timer, Clock } from 'lucide-react'

const tabs = [
  { id: 'stopwatch', label: 'Stopwatch', Icon: Clock },
  { id: 'timer', label: 'Timer', Icon: Timer },
]

export function TabSwitcher({ activeTab, onChange }) {
  return (
    <div
      role="tablist"
      className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1"
    >
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          role="tab"
          aria-selected={activeTab === id}
          onClick={() => onChange(id)}
          className={`relative flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
            activeTab === id
              ? 'text-slate-900 dark:text-slate-100'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
          }`}
        >
          {activeTab === id && (
            <motion.span
              layoutId="tab-indicator"
              className="absolute inset-0 bg-white dark:bg-slate-700 rounded-lg shadow-sm"
              transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
            />
          )}
          <span className="relative z-10 flex items-center gap-1.5">
            <Icon size={15} />
            {label}
          </span>
        </button>
      ))}
    </div>
  )
}
