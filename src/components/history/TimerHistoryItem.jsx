import { Trash2, Timer, CheckCircle, XCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { formatTimer, formatDate } from '../../utils/timeFormat'
import { useTimerStore } from '../../stores/timerStore'

export function TimerHistoryItem({ session, onDelete }) {
  const setDuration = useTimerStore((s) => s.setDuration)

  const handleRestart = () => {
    setDuration(session.durationMs)
  }

  const isCompleted = session.status === 'completed'

  return (
    <motion.div layout className="card">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
          isCompleted ? 'bg-green-100 dark:bg-green-900/30' : 'bg-slate-100 dark:bg-slate-800'
        }`}>
          <Timer size={16} className={isCompleted ? 'text-green-500 dark:text-green-400' : 'text-slate-400'} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
            {session.label || formatTimer(session.durationMs) + ' timer'}
          </p>
          <div className="flex items-center gap-1.5 mt-0.5">
            {isCompleted
              ? <CheckCircle size={11} className="text-green-500" />
              : <XCircle size={11} className="text-slate-400" />
            }
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isCompleted ? 'Completed' : 'Cancelled'} &nbsp;·&nbsp; {formatDate(session.date)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-sm font-semibold text-slate-700 dark:text-slate-300">
            {formatTimer(session.durationMs)}
          </span>
          <button
            onClick={handleRestart}
            title="Use this duration"
            className="p-1.5 rounded-lg btn btn-ghost text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400"
            aria-label="Restart with this duration"
          >
            <Timer size={15} />
          </button>
          <button
            onClick={() => onDelete(session.id)}
            className="p-1.5 rounded-lg btn btn-ghost text-slate-400 hover:text-red-500 dark:hover:text-red-400"
            aria-label="Delete session"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </motion.div>
  )
}
