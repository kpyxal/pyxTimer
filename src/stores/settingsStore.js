import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_SETTINGS = {
  theme: 'system',
  sound: {
    enabled: true,
    volume: 0.7,
    style: 'beeps',
  },
  notifications: {
    browser: false,
    timerComplete: true,
    lapMilestone: false,
  },
  display: {
    showMilliseconds: 'running', // 'always' | 'running' | 'never'
    showCircularProgress: true,
    showLapStats: true,
  },
  timer: {
    autoSave: true,
    alertDuration: 5000,
    visiblePresets: ['p1', 'p3', 'p5', 'p10', 'p15', 'p30', 'p45', 'p60'],
  },
  stopwatch: {
    autoSave: false,
    maxLaps: 99,
  },
}

export const useSettingsStore = create(
  persist(
    (set, get) => ({
      ...DEFAULT_SETTINGS,

      updateSetting(path, value) {
        const keys = path.split('.')
        set((state) => {
          const updated = { ...state }
          let obj = updated
          for (let i = 0; i < keys.length - 1; i++) {
            obj[keys[i]] = { ...obj[keys[i]] }
            obj = obj[keys[i]]
          }
          obj[keys[keys.length - 1]] = value
          return updated
        })
      },

      resetToDefaults() {
        set({ ...DEFAULT_SETTINGS })
      },
    }),
    {
      name: 'pyxtimer_settings',
    }
  )
)
