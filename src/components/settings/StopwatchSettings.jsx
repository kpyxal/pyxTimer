import { Toggle } from '../ui/Toggle'
import { useSettingsStore } from '../../stores/settingsStore'

export function StopwatchSettings() {
  const stopwatch = useSettingsStore((s) => s.stopwatch)
  const update = useSettingsStore((s) => s.updateSetting)

  return (
    <div className="flex flex-col gap-4">
      <Toggle
        id="sw-autosave"
        checked={stopwatch.autoSave}
        onChange={(v) => update('stopwatch.autoSave', v)}
        label="Auto-save sessions on stop"
      />

      <div>
        <label htmlFor="max-laps" className="label block mb-1.5">Max laps before warning</label>
        <input
          id="max-laps"
          type="number"
          min={1}
          max={999}
          value={stopwatch.maxLaps}
          onChange={(e) => update('stopwatch.maxLaps', Math.max(1, Math.min(999, Number(e.target.value))))}
          className="input w-24 text-center"
        />
      </div>
    </div>
  )
}
