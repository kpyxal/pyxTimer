import { useSettingsStore } from '../../stores/settingsStore'
import { formatStopwatch } from '../../utils/timeFormat'

export function StopwatchDisplay({ elapsedMs, status }) {
  const showMilliseconds = useSettingsStore((s) => s.display.showMilliseconds)

  const showMs =
    showMilliseconds === 'always' ||
    (showMilliseconds === 'running' && status === 'running')

  const timeStr = formatStopwatch(elapsedMs, showMs)
  const isRunning = status === 'running'

  return (
    <div className="flex flex-col items-center py-8 select-none">
      <div
        aria-live="off"
        aria-label={`Elapsed time: ${formatStopwatch(elapsedMs, true)}`}
        className={`time-display text-7xl sm:text-8xl font-bold tabular-nums tracking-tight transition-colors duration-300 ${
          isRunning
            ? 'text-indigo-500 dark:text-indigo-400'
            : status === 'stopped'
            ? 'text-slate-700 dark:text-slate-300'
            : 'text-slate-400 dark:text-slate-600'
        }`}
      >
        {timeStr}
      </div>
      <p className="mt-2 text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {status === 'running' ? 'Running' : status === 'stopped' ? 'Stopped' : 'Ready'}
      </p>
    </div>
  )
}
