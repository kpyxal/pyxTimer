import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const DEFAULT_PRESETS = [
  { id: 'p1', name: '1 min', ms: 60000 },
  { id: 'p3', name: '3 min', ms: 180000 },
  { id: 'p5', name: '5 min', ms: 300000 },
  { id: 'p10', name: '10 min', ms: 600000 },
  { id: 'p15', name: '15 min', ms: 900000 },
  { id: 'p30', name: '30 min', ms: 1800000 },
  { id: 'p45', name: '45 min', ms: 2700000 },
  { id: 'p60', name: '1 hour', ms: 3600000 },
]

const initialState = {
  status: 'idle', // 'idle' | 'running' | 'paused' | 'finished'
  durationMs: 0,
  remainingMs: 0,
  startTime: null,
  pausedAt: null,
  presets: DEFAULT_PRESETS,
  customPresets: [],
  _intervalId: null,
}

export const useTimerStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      setDuration(ms) {
        const { _intervalId } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({
          durationMs: ms,
          remainingMs: ms,
          status: 'idle',
          startTime: null,
          pausedAt: null,
          _intervalId: null,
        })
      },

      start() {
        const { durationMs, status } = get()
        if (durationMs <= 0 || status === 'running') return

        const startTime = Date.now()
        const intervalId = setInterval(() => {
          const { startTime, durationMs, status } = get()
          if (status !== 'running') return
          const elapsed = Date.now() - startTime
          const remaining = Math.max(0, durationMs - elapsed)
          set({ remainingMs: remaining })
          if (remaining <= 0) {
            const { _intervalId } = get()
            if (_intervalId) clearInterval(_intervalId)
            set({ status: 'finished', remainingMs: 0, _intervalId: null })
          }
        }, 10)

        set({ status: 'running', startTime, _intervalId: intervalId })
      },

      pause() {
        const { _intervalId, remainingMs } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({ status: 'paused', pausedAt: remainingMs, _intervalId: null, startTime: null })
      },

      resume() {
        const { remainingMs, status } = get()
        if (status !== 'paused' || remainingMs <= 0) return

        const startTime = Date.now() - (get().durationMs - remainingMs)
        const intervalId = setInterval(() => {
          const { durationMs, status } = get()
          if (status !== 'running') return
          const elapsed = Date.now() - get().startTime
          const remaining = Math.max(0, durationMs - elapsed)
          set({ remainingMs: remaining })
          if (remaining <= 0) {
            const { _intervalId } = get()
            if (_intervalId) clearInterval(_intervalId)
            set({ status: 'finished', remainingMs: 0, _intervalId: null })
          }
        }, 10)

        set({ status: 'running', startTime, _intervalId: intervalId })
      },

      stop() {
        const { _intervalId, durationMs } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({
          status: 'idle',
          remainingMs: durationMs,
          startTime: null,
          pausedAt: null,
          _intervalId: null,
        })
      },

      restart() {
        const { _intervalId, durationMs } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({
          status: 'idle',
          remainingMs: durationMs,
          startTime: null,
          pausedAt: null,
          _intervalId: null,
        })
        // Auto start
        setTimeout(() => get().start(), 0)
      },

      addMinute() {
        const { remainingMs, durationMs } = get()
        // The running interval reads durationMs via get() each tick, so just
        // bumping both values is sufficient — no startTime adjustment needed.
        set({ remainingMs: remainingMs + 60000, durationMs: durationMs + 60000 })
      },

      addPreset(name, ms) {
        const { customPresets } = get()
        const preset = { id: `custom_${Date.now()}`, name, ms, isCustom: true }
        set({ customPresets: [...customPresets, preset] })
      },

      removePreset(id) {
        const { customPresets } = get()
        set({ customPresets: customPresets.filter((p) => p.id !== id) })
      },

      saveSession(label) {
        const { durationMs } = get()
        return {
          id: Date.now(),
          label: label || '',
          durationMs,
          status: 'completed',
          date: new Date().toISOString(),
        }
      },

      getAllPresets() {
        const { presets, customPresets } = get()
        return [...presets, ...customPresets]
      },
    }),
    {
      name: 'pyxtimer_timer_state',
      partialize: (state) => ({
        durationMs: state.durationMs,
        customPresets: state.customPresets,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.status = 'idle'
          state.remainingMs = state.durationMs
          state.startTime = null
          state.pausedAt = null
          state._intervalId = null
          if (!state.presets || state.presets.length === 0) {
            state.presets = DEFAULT_PRESETS
          }
        }
      },
    }
  )
)
