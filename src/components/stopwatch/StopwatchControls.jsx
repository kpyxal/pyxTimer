import { useState } from 'react'
import { Flag, Square, Play, RotateCcw, Save } from 'lucide-react'
import { Button } from '../ui/Button'
import { useHistoryStore } from '../../stores/historyStore'
import { useSettingsStore } from '../../stores/settingsStore'

export function StopwatchControls({ store, onToast }) {
  const { status, elapsedMs, start, stop, reset, lap, saveSession } = store
  const addStopwatchSession = useHistoryStore((s) => s.addStopwatchSession)
  const autoSave = useSettingsStore((s) => s.stopwatch.autoSave)

  const [showSave, setShowSave] = useState(false)
  const [saveLabel, setSaveLabel] = useState('')

  const handleStop = () => {
    stop()
    if (autoSave) {
      const session = saveSession('')
      addStopwatchSession(session)
      onToast?.('Session saved to history', 'success')
    } else {
      setShowSave(true)
    }
  }

  const handleSave = () => {
    const session = saveSession(saveLabel)
    addStopwatchSession(session)
    setSaveLabel('')
    setShowSave(false)
    reset()
    onToast?.('Session saved to history', 'success')
  }

  const handleClear = () => {
    setShowSave(false)
    setSaveLabel('')
    reset()
  }

  if (showSave && status === 'stopped') {
    return (
      <div className="flex flex-col gap-3 w-full">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Label (optional, e.g. Morning run)"
            value={saveLabel}
            onChange={(e) => setSaveLabel(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
            className="input flex-1 text-sm"
            autoFocus
          />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <Button variant="success" fullWidth onClick={handleSave}>
            <Save size={16} /> Save to History
          </Button>
          <Button variant="ghost" fullWidth onClick={handleClear}>
            Clear
          </Button>
        </div>
      </div>
    )
  }

  if (status === 'idle') {
    return (
      <div className="flex justify-center">
        <Button variant="success" size="lg" onClick={start} aria-label="Start stopwatch">
          <Play size={20} fill="currentColor" /> Start
        </Button>
      </div>
    )
  }

  if (status === 'running') {
    return (
      <div className="grid grid-cols-3 gap-3">
        <Button variant="secondary" size="lg" onClick={lap} aria-label="Record lap (L)">
          <Flag size={18} /> Lap
        </Button>
        <Button variant="danger" size="lg" onClick={handleStop} aria-label="Stop stopwatch">
          <Square size={18} fill="currentColor" /> Stop
        </Button>
        <div />
      </div>
    )
  }

  if (status === 'stopped') {
    return (
      <div className="grid grid-cols-3 gap-3">
        <Button variant="ghost" size="lg" onClick={() => { setShowSave(false); reset() }} aria-label="Reset stopwatch (R)">
          <RotateCcw size={18} /> Reset
        </Button>
        <Button variant="success" size="lg" onClick={start} aria-label="Resume stopwatch">
          <Play size={20} fill="currentColor" /> Start
        </Button>
        <div />
      </div>
    )
  }

  return null
}
