import { useState } from 'react'
import { ChevronDown, Trash2, Clock } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { formatStopwatch, formatDate } from '../../utils/timeFormat'

export function StopwatchHistoryItem({ session, onDelete }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.div
      layout
      className="card overflow-hidden"
    >
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center shrink-0">
          <Clock size={16} className="text-indigo-500 dark:text-indigo-400" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
            {session.label || 'Stopwatch Session'}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {formatDate(session.date)} &nbsp;·&nbsp; {session.laps?.length || 0} laps
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">
            {formatStopwatch(session.totalMs, false)}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(session.id) }}
            className="p-1.5 rounded-lg btn btn-ghost text-slate-400 hover:text-red-500 dark:hover:text-red-400"
            aria-label="Delete session"
          >
            <Trash2 size={15} />
          </button>
          <ChevronDown
            size={16}
            className={`text-slate-400 transition-transform ${expanded ? 'rotate-180' : ''}`}
          />
        </div>
      </div>

      <AnimatePresence>
        {expanded && session.laps?.length > 0 && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-slate-100 dark:border-slate-800"
          >
            <div className="px-4 py-2">
              <table className="w-full text-xs">
                <thead>
                  <tr className="text-slate-400 dark:text-slate-500">
                    <th className="text-left py-1 font-medium">Lap</th>
                    <th className="text-right py-1 font-medium">Lap Time</th>
                    <th className="text-right py-1 font-medium">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {session.laps.map((lap) => (
                    <tr key={lap.id} className="border-t border-slate-50 dark:border-slate-800/50">
                      <td className="py-1 font-mono text-slate-500 dark:text-slate-400">#{lap.number}</td>
                      <td className="py-1 text-right font-mono text-slate-700 dark:text-slate-300">{formatStopwatch(lap.lapMs, false)}</td>
                      <td className="py-1 text-right font-mono text-slate-500 dark:text-slate-400">{formatStopwatch(lap.totalMs, false)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
