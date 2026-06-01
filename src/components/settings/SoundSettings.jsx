import { Volume2 } from 'lucide-react'
import { Toggle } from '../ui/Toggle'
import { Slider } from '../ui/Slider'
import { Button } from '../ui/Button'
import { useSettingsStore } from '../../stores/settingsStore'
import { useSound } from '../../hooks/useSound'

const STYLES = ['beeps', 'bell', 'chime', 'ding']

export function SoundSettings() {
  const sound = useSettingsStore((s) => s.sound)
  const update = useSettingsStore((s) => s.updateSetting)
  const { preview } = useSound()

  return (
    <div className="flex flex-col gap-4">
      <Toggle
        id="sound-enabled"
        checked={sound.enabled}
        onChange={(v) => update('sound.enabled', v)}
        label="Timer completion sound"
      />

      {sound.enabled && (
        <>
          <Slider
            id="volume"
            label="Volume"
            value={sound.volume}
            min={0}
            max={1}
            step={0.01}
            onChange={(v) => update('sound.volume', v)}
          />

          <div>
            <p className="label mb-2">Sound style</p>
            <div className="flex gap-2 flex-wrap">
              {STYLES.map((s) => (
                <button
                  key={s}
                  onClick={() => update('sound.style', s)}
                  className={`px-3 py-1.5 text-sm rounded-lg border capitalize font-medium transition-colors ${
                    sound.style === s
                      ? 'bg-indigo-500 text-white border-indigo-500'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-indigo-400'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <Button variant="secondary" size="sm" onClick={preview} className="w-fit">
            <Volume2 size={15} /> Preview Sound
          </Button>
        </>
      )}
    </div>
  )
}
