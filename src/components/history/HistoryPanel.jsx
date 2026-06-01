import { useState, useMemo } from 'react'
import { ChevronDown, Search, Download, Trash2, Clock, Timer, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useHistoryStore } from '../../stores/historyStore'
import { StopwatchHistoryItem } from './StopwatchHistoryItem'
import { TimerHistoryItem } from './TimerHistoryItem'
import { Modal } from '../ui/Modal'
import { Button } from '../ui/Button'
import { exportStopwatchCSV, exportTimerCSV, downloadCSV, downloadJSON } from '../../utils/csvExport'

const isMobile = () => window.innerWidth < 768

export function HistoryPanel({ onToast }) {
  const [expanded, setExpanded] = useState(!isMobile())
  const [activeTab, setActiveTab] = useState('stopwatch')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState('newest')
  const [clearModal, setClearModal] = useState(false)
  const [confirmText, setConfirmText] = useState('')

  const store = useHistoryStore()
  const { stopwatchSessions, timerSessions, deleteSession, clearAll, exportJSON } = store

  const filtered = useMemo(() => {
    const sessions = activeTab === 'stopwatch' ? stopwatchSessions : timerSessions
    const q = search.toLowerCase()
    const result = q
      ? sessions.filter((s) => (s.label || '').toLowerCase().includes(q))
      : [...sessions]
    return sort === 'oldest' ? result.reverse() : result
  }, [activeTab, stopwatchSessions, timerSessions, search, sort])

  const totalCount = stopwatchSessions.length + timerSessions.length

  const handleExportCSV = () => {
    const content = activeTab === 'stopwatch'
      ? exportStopwatchCSV(stopwatchSessions)
      : exportTimerCSV(timerSessions)
    downloadCSV(content, `pyxtimer-${activeTab}-history.csv`)
    onToast?.('CSV exported', 'success')
  }

  const handleExportJSON = () => {
    downloadJSON(exportJSON(), 'pyxtimer-history.json')
    onToast?.('JSON exported', 'success')
  }

  const handleClearAll = () => {
    if (confirmText !== 'CONFIRM') return
    clearAll(activeTab)
    setClearModal(false)
    setConfirmText('')
    onToast?.('History cleared', 'info')
  }

  return (
    <div className="w-full mt-6 border-t border-slate-200 dark:border-slate-800 pt-6">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-2 w-full group focus:outline-none"
        aria-expanded={expanded}
      >
        <h2 className="text-base font-semibold text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-slate-100 transition-colors">
          History
        </h2>
        {totalCount > 0 && (
          <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
            {totalCount}
          </span>
        )}
        <ChevronDown
          size={16}
          className={`ml-auto text-slate-400 transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-4 flex flex-col gap-4">
              {/* Sub-tabs */}
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
                {[
                  { id: 'stopwatch', label: 'Stopwatch', Icon: Clock, count: stopwatchSessions.length },
                  { id: 'timer', label: 'Timer', Icon: Timer, count: timerSessions.length },
                ].map(({ id, label, Icon, count }) => (
                  <button
                    key={id}
                    onClick={() => setActiveTab(id)}
                    className={`relative flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                      activeTab === id
                        ? 'bg-white dark:bg-slate-700 shadow-sm text-slate-900 dark:text-slate-100'
                        : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                  >
                    <Icon size={14} />
                    {label}
                    {count > 0 && (
                      <span className="text-xs text-slate-400 dark:text-slate-500">({count})</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Toolbar */}
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by label…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="input pl-8 text-sm py-2"
                  />
                </div>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="input text-sm py-2 w-32"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-wrap">
                <Button variant="ghost" size="sm" onClick={handleExportCSV}>
                  <Download size={14} /> CSV
                </Button>
                <Button variant="ghost" size="sm" onClick={handleExportJSON}>
                  <FileText size={14} /> JSON
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setClearModal(true)} className="text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 ml-auto">
                  <Trash2 size={14} /> Clear
                </Button>
              </div>

              {/* List */}
              <div className="flex flex-col gap-2">
                <AnimatePresence mode="popLayout">
                  {filtered.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 text-sm text-slate-400 dark:text-slate-500"
                    >
                      {search ? 'No sessions match your search.' : 'No history yet. Start timing!'}
                    </motion.div>
                  ) : activeTab === 'stopwatch' ? (
                    filtered.map((s) => (
                      <StopwatchHistoryItem
                        key={s.id}
                        session={s}
                        onDelete={(id) => deleteSession('stopwatch', id)}
                      />
                    ))
                  ) : (
                    filtered.map((s) => (
                      <TimerHistoryItem
                        key={s.id}
                        session={s}
                        onDelete={(id) => deleteSession('timer', id)}
                      />
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clear confirmation modal */}
      <Modal isOpen={clearModal} onClose={() => { setClearModal(false); setConfirmText('') }} title={`Clear ${activeTab} history`}>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          This will permanently delete all {activeTab} sessions. Type <strong>CONFIRM</strong> to proceed.
        </p>
        <input
          type="text"
          placeholder="Type CONFIRM"
          value={confirmText}
          onChange={(e) => setConfirmText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleClearAll()}
          className="input mb-4"
          autoFocus
        />
        <div className="flex gap-3">
          <Button variant="ghost" fullWidth onClick={() => { setClearModal(false); setConfirmText('') }}>
            Cancel
          </Button>
          <Button variant="danger" fullWidth onClick={handleClearAll} disabled={confirmText !== 'CONFIRM'}>
            Clear All
          </Button>
        </div>
      </Modal>
    </div>
  )
}
