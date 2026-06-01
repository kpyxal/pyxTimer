import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AppHeader } from './components/layout/AppHeader'
import { StopwatchTab } from './components/stopwatch/StopwatchTab'
import { TimerTab } from './components/timer/TimerTab'
import { HistoryPanel } from './components/history/HistoryPanel'
import { SettingsPanel } from './components/settings/SettingsPanel'
import { ToastContainer } from './components/ui/Toast'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import { useStopwatchStore } from './stores/stopwatchStore'
import { useTimerStore } from './stores/timerStore'

export default function App() {
  const [activeTab, setActiveTab] = useState('stopwatch')
  const [settingsOpen, setSettingsOpen] = useState(false)
  const { toasts, addToast, removeToast } = useToast()

  // Theme init (run once)
  useTheme()

  const stopwatchStore = useStopwatchStore()
  const timerStore = useTimerStore()

  useKeyboardShortcuts(activeTab, stopwatchStore, timerStore)

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-200">
      <AppHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onSettingsOpen={() => setSettingsOpen(true)}
      />

      <main className="max-w-2xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            {activeTab === 'stopwatch' ? (
              <StopwatchTab onToast={addToast} />
            ) : (
              <TimerTab onToast={addToast} />
            )}
          </motion.div>
        </AnimatePresence>

        <HistoryPanel onToast={addToast} />
      </main>

      {/* Footer */}
      <footer className="text-center py-6 mt-4 text-xs text-slate-400 dark:text-slate-600 border-t border-slate-100 dark:border-slate-800">
        <p>
          PyxTimer — <em>Time everything. Miss nothing.</em>
          <br className="sm:hidden" />
          {' '}· Built by{' '}
          <a
            href="https://github.com/pyxtimer"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-500 transition-colors"
          >
            Kpyxal Solutions LLP
          </a>
          , Gandhinagar, Gujarat, India
        </p>
      </footer>

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onToast={addToast}
      />

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  )
}
