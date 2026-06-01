import { useEffect, useRef, useState } from 'react'
import { useTimerStore } from '../../stores/timerStore'
import { useHistoryStore } from '../../stores/historyStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { useSound } from '../../hooks/useSound'
import { useNotifications } from '../../hooks/useNotifications'
import { TimerInput } from './TimerInput'
import { TimerDisplay } from './TimerDisplay'
import { TimerControls } from './TimerControls'
import { PresetButtons } from './PresetButtons'
import { TimerAlert } from './TimerAlert'
import { formatTimer } from '../../utils/timeFormat'

export function TimerTab({ onToast }) {
  const store = useTimerStore()
  const { status, durationMs, remainingMs, presets, customPresets,
    setDuration, start, pause, resume, stop, restart, addMinute,
    addPreset, removePreset, saveSession } = store

  const addTimerSession = useHistoryStore((s) => s.addTimerSession)
  const autoSave = useSettingsStore((s) => s.timer.autoSave)
  const alertDuration = useSettingsStore((s) => s.timer.alertDuration)

  const { play: playAlert } = useSound()
  const { notify } = useNotifications()

  const [showAlert, setShowAlert] = useState(false)
  const prevStatus = useRef(status)
  const alertTimer = useRef(null)

  useEffect(() => {
    if (prevStatus.current !== 'finished' && status === 'finished') {
      // Trigger completion effects
      playAlert()
      notify('⏰ Time\'s up! — PyxTimer', `Your ${formatTimer(durationMs)} timer is done.`)
      document.title = "⏰ Time's up! — PyxTimer"
      setShowAlert(true)

      if (autoSave) {
        const session = saveSession('')
        addTimerSession(session)
      }

      if (alertDuration !== -1) {
        alertTimer.current = setTimeout(() => {
          setShowAlert(false)
          document.title = 'PyxTimer — Time everything. Miss nothing.'
        }, alertDuration)
      }
    }
    prevStatus.current = status
  }, [status])

  useEffect(() => {
    return () => {
      if (alertTimer.current) clearTimeout(alertTimer.current)
      document.title = 'PyxTimer — Time everything. Miss nothing.'
    }
  }, [])

  const handleDismiss = () => {
    if (alertTimer.current) clearTimeout(alertTimer.current)
    setShowAlert(false)
    document.title = 'PyxTimer — Time everything. Miss nothing.'
  }

  const handleSetNew = () => {
    handleDismiss()
    stop()
  }

  const handleRestart = () => {
    handleDismiss()
    restart()
  }

  const isIdle = status === 'idle' || status === 'finished'

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      {/* Input (only shown when idle) */}
      {isIdle && status !== 'finished' && (
        <TimerInput durationMs={durationMs} onSet={setDuration} />
      )}

      {/* Display (shown when running/paused/finished) */}
      {!isIdle && (
        <TimerDisplay
          remainingMs={remainingMs}
          durationMs={durationMs}
          status={status}
        />
      )}

      {/* Finished display */}
      {status === 'finished' && (
        <TimerDisplay
          remainingMs={0}
          durationMs={durationMs}
          status={status}
        />
      )}

      {/* Controls */}
      <div className="w-full max-w-xs sm:max-w-sm">
        <TimerControls
          status={status}
          durationMs={durationMs}
          onStart={start}
          onPause={pause}
          onResume={resume}
          onStop={stop}
          onRestart={handleRestart}
          onAddMinute={addMinute}
          onSetNew={handleSetNew}
        />
      </div>

      {/* Presets (shown when idle) */}
      {(status === 'idle') && (
        <div className="w-full">
          <PresetButtons
            presets={presets}
            customPresets={customPresets}
            onSelect={(ms) => setDuration(ms)}
            onAddCustom={addPreset}
            onRemoveCustom={removePreset}
          />
        </div>
      )}

      {status === 'idle' && durationMs === 0 && (
        <p className="text-xs text-slate-400 dark:text-slate-500 text-center mt-1">
          Set a time above or pick a preset &nbsp;·&nbsp; <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono">Space</kbd> start &nbsp;·&nbsp; <kbd className="px-1.5 py-0.5 text-xs bg-slate-100 dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700 font-mono">Esc</kbd> stop
        </p>
      )}

      <TimerAlert
        isVisible={showAlert}
        onDismiss={handleDismiss}
        onRestart={handleRestart}
      />
    </div>
  )
}
