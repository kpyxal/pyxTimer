import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Toggle } from '../ui/Toggle'
import { Button } from '../ui/Button'
import { useSettingsStore } from '../../stores/settingsStore'
import { useTimerStore } from '../../stores/timerStore'
import { hmsToMs, msToHMS } from '../../utils/timeFormat'

const ALERT_OPTIONS = [
  { value: 3000, label: '3s' },
  { value: 5000, label: '5s' },
  { value: 10000, label: '10s' },
  { value: -1, label: 'Until dismissed' },
]

const DEFAULT_PRESETS = [
  { id: 'p1', name: '1 min' },
  { id: 'p3', name: '3 min' },
  { id: 'p5', name: '5 min' },
  { id: 'p10', name: '10 min' },
  { id: 'p15', name: '15 min' },
  { id: 'p30', name: '30 min' },
  { id: 'p45', name: '45 min' },
  { id: 'p60', name: '1 hour' },
]

export function TimerSettings() {
  const timer = useSettingsStore((s) => s.timer)
  const update = useSettingsStore((s) => s.updateSetting)
  const { customPresets, addPreset, removePreset } = useTimerStore()

  const [newName, setNewName] = useState('')
  const [newH, setNewH] = useState(0)
  const [newM, setNewM] = useState(5)
  const [newS, setNewS] = useState(0)

  const togglePreset = (id) => {
    const visible = timer.visiblePresets.includes(id)
      ? timer.visiblePresets.filter((p) => p !== id)
      : [...timer.visiblePresets, id]
    update('timer.visiblePresets', visible)
  }

  const handleAdd = () => {
    const ms = hmsToMs(newH, newM, newS)
    if (ms === 0 || !newName.trim()) return
    addPreset(newName.trim(), ms)
    setNewName('')
    setNewH(0); setNewM(5); setNewS(0)
  }

  return (
    <div className="flex flex-col gap-5">
      <Toggle
        id="timer-autosave"
        checked={timer.autoSave}
        onChange={(v) => update('timer.autoSave', v)}
        label="Auto-save completed timers"
      />

      <div>
        <p className="label mb-2">Alert display duration</p>
        <div className="flex gap-2 flex-wrap">
          {ALERT_OPTIONS.map((o) => (
            <button
              key={o.value}
              onClick={() => update('timer.alertDuration', o.value)}
              className={`px-3 py-1.5 text-sm rounded-lg border font-medium transition-colors ${
                timer.alertDuration === o.value
                  ? 'bg-indigo-500 text-white border-indigo-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label mb-2">Visible default presets</p>
        <div className="flex flex-wrap gap-2">
          {DEFAULT_PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => togglePreset(p.id)}
              className={`px-3 py-1.5 text-sm rounded-lg border font-medium transition-colors ${
                timer.visiblePresets.includes(p.id)
                  ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border-indigo-300 dark:border-indigo-700'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 line-through hover:no-underline'
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="label mb-2">Custom presets</p>
        <div className="flex flex-col gap-2">
          {customPresets.map((p) => (
            <div key={p.id} className="flex items-center gap-2 text-sm">
              <span className="flex-1 text-slate-700 dark:text-slate-300">{p.name}</span>
              <button
                onClick={() => removePreset(p.id)}
                className="p-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-500"
                aria-label="Remove preset"
              >
                <X size={14} />
              </button>
            </div>
          ))}
          <div className="flex flex-col gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <input
              type="text"
              placeholder="Preset name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="input text-sm py-1.5"
            />
            <div className="flex gap-2 items-center">
              <input type="number" min={0} max={99} value={newH} onChange={(e) => setNewH(+e.target.value)} className="input text-sm py-1.5 w-16 text-center" placeholder="H" />
              <span className="text-slate-400">:</span>
              <input type="number" min={0} max={59} value={newM} onChange={(e) => setNewM(+e.target.value)} className="input text-sm py-1.5 w-16 text-center" placeholder="M" />
              <span className="text-slate-400">:</span>
              <input type="number" min={0} max={59} value={newS} onChange={(e) => setNewS(+e.target.value)} className="input text-sm py-1.5 w-16 text-center" placeholder="S" />
              <Button variant="primary" size="sm" onClick={handleAdd} disabled={!newName.trim()}>
                <Plus size={14} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
