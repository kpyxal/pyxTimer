import { AnimatePresence, motion } from 'framer-motion'
import { formatStopwatch } from '../../utils/timeFormat'
import { useSettingsStore } from '../../stores/settingsStore'

export function LapTable({ laps, elapsedMs, lastLapTotalMs, status, lapStats }) {
  const showStats = useSettingsStore((s) => s.display.showLapStats)
  if (laps.length === 0 && status !== 'running') return null

  const { bestId, worstId } = lapStats || {}
  const reversedLaps = [...laps].reverse()

  const currentLapMs = status === 'running' ? (elapsedMs - lastLapTotalMs) : null

  return (
    <div className="w-full mt-2">
      <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-700">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700">
              <th className="text-left px-4 py-2 font-semibold text-slate-500 dark:text-slate-400 w-16">Lap</th>
              <th className="text-right px-4 py-2 font-semibold text-slate-500 dark:text-slate-400">Lap Time</th>
              <th className="text-right px-4 py-2 font-semibold text-slate-500 dark:text-slate-400">Total</th>
            </tr>
          </thead>
          <tbody>
            {/* Current lap row */}
            {currentLapMs !== null && (
              <tr className="border-b border-slate-100 dark:border-slate-800 bg-indigo-50/50 dark:bg-indigo-900/10">
                <td className="px-4 py-2.5 font-mono text-slate-400 dark:text-slate-500 text-xs">Current</td>
                <td className="px-4 py-2.5 text-right font-mono text-indigo-500 dark:text-indigo-400 font-medium">
                  {formatStopwatch(currentLapMs)}
                </td>
                <td className="px-4 py-2.5 text-right font-mono text-slate-500 dark:text-slate-400">
                  {formatStopwatch(elapsedMs)}
                </td>
              </tr>
            )}
            <AnimatePresence initial={false}>
              {reversedLaps.map((lap) => {
                const isBest = showStats && bestId === lap.id && laps.length > 1
                const isWorst = showStats && worstId === lap.id && laps.length > 1
                return (
                  <motion.tr
                    key={lap.id}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`border-b border-slate-100 dark:border-slate-800 last:border-0 ${
                      isBest ? 'bg-green-50 dark:bg-green-900/10' : isWorst ? 'bg-red-50 dark:bg-red-900/10' : ''
                    }`}
                  >
                    <td className="px-4 py-2.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                      #{lap.number}
                    </td>
                    <td className={`px-4 py-2.5 text-right font-mono font-medium ${
                      isBest ? 'text-green-600 dark:text-green-400' :
                      isWorst ? 'text-red-600 dark:text-red-400' :
                      'text-slate-700 dark:text-slate-300'
                    }`}>
                      {formatStopwatch(lap.lapMs)}
                      {isBest && <span className="ml-1.5 text-xs bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 px-1 rounded">Best</span>}
                      {isWorst && <span className="ml-1.5 text-xs bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 px-1 rounded">Worst</span>}
                    </td>
                    <td className="px-4 py-2.5 text-right font-mono text-slate-500 dark:text-slate-400">
                      {formatStopwatch(lap.totalMs)}
                    </td>
                  </motion.tr>
                )
              })}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  )
}
