import { Toggle } from '../ui/Toggle'
import { useSettingsStore } from '../../stores/settingsStore'

const MS_OPTIONS = [
  { value: 'always', label: 'Always' },
  { value: 'running', label: 'While running only' },
  { value: 'never', label: 'Never' },
]

export function DisplaySettings() {
  const display = useSettingsStore((s) => s.display)
  const update = useSettingsStore((s) => s.updateSetting)

  return (
    <div className="flex flex-col gap-4">
      <div>
        <p className="label mb-2">Show milliseconds</p>
        <div className="flex gap-2 flex-wrap">
          {MS_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => update('display.showMilliseconds', o.value)}
              className={`px-3 py-1.5 text-sm rounded-lg border font-medium transition-colors ${
                display.showMilliseconds === o.value
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <Toggle
        id="show-progress"
        checked={display.showCircularProgress}
        onChange={(v) => update('display.showCircularProgress', v)}
        label="Show circular progress ring (timer)"
      />

      <Toggle
        id="show-lap-stats"
        checked={display.showLapStats}
        onChange={(v) => update('display.showLapStats', v)}
        label="Highlight best/worst laps"
      />
    </div>
  )
}
