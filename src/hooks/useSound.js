import { useSettingsStore } from '../stores/settingsStore'
import { playSound } from '../utils/soundGenerator'

export function useSound() {
  const sound = useSettingsStore((s) => s.sound)

  const play = () => {
    if (!sound.enabled) return
    playSound(sound.style, sound.volume)
  }

  const preview = () => {
    playSound(sound.style, sound.volume)
  }

  return { play, preview }
}
