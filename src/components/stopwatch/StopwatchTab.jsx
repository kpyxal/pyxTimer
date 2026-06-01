import { useStopwatchStore } from '../../stores/stopwatchStore'
import { StopwatchDisplay } from './StopwatchDisplay'
import { StopwatchControls } from './StopwatchControls'
import { LapTable } from './LapTable'

export function StopwatchTab({ onToast }) {
  const store = useStopwatchStore()
  const { status, elapsedMs, laps, lastLapTotalMs, getLapStats } = store
  const lapStats = getLapStats()

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <StopwatchDisplay elapsedMs={elapsedMs} status={status} />
      <div className="w-full max-w-xs sm:max-w-sm">
        <StopwatchControls store={store} onToast={onToast} />
      </div>
      {(laps.length > 0 || status === 'running') && (
        <div className="w-full">
          <LapTable
            laps={laps}
            elapsedMs={elapsedMs}
            lastLapTotalMs={lastLapTotalMs}
            status={status}
            lapStats={lapStats}
          />
        </div>
      )}
      {laps.length === 0 && status === 'idle' && (
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-2">
          Press <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono">Space</kbd> to start &nbsp;·&nbsp; <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono">L</kbd> to lap &nbsp;·&nbsp; <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono">R</kbd> to reset
        </p>
      )}
    </div>
  )
}
