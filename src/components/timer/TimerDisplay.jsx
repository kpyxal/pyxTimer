import { useSettingsStore } from '../../stores/settingsStore'
import { CircularProgress } from './CircularProgress'
import { formatTimer } from '../../utils/timeFormat'

function getTimerColor(remaining, total) {
  if (total === 0 || remaining <= 0) return { text: 'text-red-500 dark:text-red-400', ring: '#ef4444' }
  const pct = remaining / total
  if (pct <= 0.1) return { text: 'text-red-500 dark:text-red-400', ring: '#ef4444' }
  if (pct <= 0.5) return { text: 'text-amber-500 dark:text-amber-400', ring: '#f59e0b' }
  return { text: 'text-indigo-500 dark:text-indigo-400', ring: '#6366f1' }
}

export function TimerDisplay({ remainingMs, durationMs, status }) {
  const showProgress = useSettingsStore((s) => s.display.showCircularProgress)
  const colors = getTimerColor(remainingMs, durationMs)
  const isLow = durationMs > 0 && remainingMs / durationMs <= 0.1 && remainingMs > 0
  const isFinished = status === 'finished'
  const timeStr = formatTimer(remainingMs)

  const statusLabel =
    status === 'running'  ? 'Running'    :
    status === 'paused'   ? 'Paused'     :
    status === 'finished' ? "Time's up!" : 'Ready'

  const timeClass = [
    'time-display font-bold tabular-nums transition-colors duration-300',
    colors.text,
    isLow && !isFinished ? 'animate-pulse-timer' : '',
    isFinished            ? 'animate-flash'       : '',
  ].join(' ')

  // ── Without ring ──────────────────────────────────────────────────────────
  if (!showProgress) {
    return (
      <div className="flex flex-col items-center py-8 gap-2 select-none">
        <div aria-live="off" aria-label={`Time remaining: ${timeStr}`}
          className={`${timeClass} text-7xl sm:text-8xl`}>
          {timeStr}
        </div>
        <p className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
          {statusLabel}
        </p>
      </div>
    )
  }

  // ── With ring ─────────────────────────────────────────────────────────────
  // Container is max-w-xs (320 px). With r=44 in a 100-unit viewBox the inner
  // diameter is ≈84 % of 320 px = 269 px. JetBrains Mono bold "HH:MM:SS" at
  // text-5xl (48 px) is ~230 px wide — fits comfortably with ~20 px of margin.
  return (
    <div className="flex flex-col items-center gap-3 select-none w-full">
      <div className="relative w-full max-w-xs aspect-square mx-auto">
        <CircularProgress
          remaining={remainingMs}
          total={durationMs}
          color={colors.ring}
        />
        {/* Time centered inside ring */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            aria-live="off"
            aria-label={`Time remaining: ${timeStr}`}
            className={`${timeClass} text-5xl sm:text-6xl`}
          >
            {timeStr}
          </div>
        </div>
      </div>

      {/* Status label sits cleanly BELOW the ring */}
      <p className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500 -mt-1">
        {statusLabel}
      </p>
    </div>
  )
}
