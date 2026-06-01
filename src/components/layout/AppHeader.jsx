import { Settings } from 'lucide-react'
import { TabSwitcher } from './TabSwitcher'
import { ThemeToggle } from './ThemeToggle'

export function AppHeader({ activeTab, onTabChange, onSettingsOpen }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
        {/* Logo */}
        <a
          href="/"
          className="flex items-center gap-2 shrink-0 group"
          aria-label="PyxTimer Home"
        >
          <span className="text-xl select-none" aria-hidden="true">⏱</span>
          <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
            Pyx<span className="text-indigo-500">Timer</span>
          </span>
        </a>

        {/* Tab switcher — center */}
        <div className="flex-1 flex justify-center">
          <TabSwitcher activeTab={activeTab} onChange={onTabChange} />
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1 shrink-0">
          <ThemeToggle />
          <button
            onClick={onSettingsOpen}
            aria-label="Settings"
            title="Settings"
            className="p-2 rounded-xl btn btn-ghost text-slate-600 dark:text-slate-300"
          >
            <Settings size={20} />
          </button>
        </div>
      </div>
    </header>
  )
}
