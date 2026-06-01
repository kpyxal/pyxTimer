import { Play, Pause, Square, RotateCcw, Plus, Timer } from 'lucide-react'
import { Button } from '../ui/Button'

export function TimerControls({ status, durationMs, onStart, onPause, onResume, onStop, onRestart, onAddMinute, onSetNew }) {
  if (status === 'idle') {
    return (
      <div className="flex justify-center">
        <Button variant="success" size="lg" onClick={onStart} disabled={durationMs === 0} aria-label="Start timer (Space)">
          <Play size={20} fill="currentColor" /> Start
        </Button>
      </div>
    )
  }

  if (status === 'running') {
    return (
      <div className="flex items-center justify-center gap-3">
        <Button variant="secondary" size="lg" onClick={onPause} aria-label="Pause timer (Space)">
          <Pause size={18} /> Pause
        </Button>
        <Button variant="danger" size="lg" onClick={onStop} aria-label="Stop timer (Escape)">
          <Square size={18} fill="currentColor" /> Stop
        </Button>
        <button
          onClick={onAddMinute}
          aria-label="Add one minute"
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
        >
          <Plus size={15} /> 1 Min
        </button>
      </div>
    )
  }

  if (status === 'paused') {
    return (
      <div className="flex items-center justify-center gap-3">
        <Button variant="success" size="lg" onClick={onResume} aria-label="Resume timer (Space)">
          <Play size={18} fill="currentColor" /> Resume
        </Button>
        <Button variant="danger" size="lg" onClick={onStop} aria-label="Stop timer (Escape)">
          <Square size={18} fill="currentColor" /> Stop
        </Button>
        <button
          onClick={onRestart}
          aria-label="Restart timer (R)"
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors active:scale-95"
        >
          <RotateCcw size={15} /> Restart
        </button>
      </div>
    )
  }

  if (status === 'finished') {
    return (
      <div className="flex items-center justify-center gap-3">
        <Button variant="secondary" size="lg" onClick={onRestart} aria-label="Restart timer (R)">
          <RotateCcw size={18} /> Restart
        </Button>
        <Button variant="ghost" size="lg" onClick={onSetNew} aria-label="Set new timer">
          <Timer size={18} /> Set New
        </Button>
      </div>
    )
  }

  return null
}
