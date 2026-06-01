import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_LAPS = 99

const initialState = {
  status: 'idle', // 'idle' | 'running' | 'stopped'
  elapsedMs: 0,
  laps: [],
  startTime: null,
  lastLapTotalMs: 0,
  _intervalId: null,
}

export const useStopwatchStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      start() {
        const { status, elapsedMs } = get()
        if (status === 'running') return

        const startTime = Date.now() - elapsedMs
        const intervalId = setInterval(() => {
          set({ elapsedMs: Date.now() - get().startTime })
        }, 10)

        set({ status: 'running', startTime, _intervalId: intervalId })
      },

      stop() {
        const { _intervalId, elapsedMs, startTime } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({
          status: 'stopped',
          elapsedMs: startTime ? Date.now() - startTime : elapsedMs,
          _intervalId: null,
          startTime: null,
        })
      },

      reset() {
        const { _intervalId } = get()
        if (_intervalId) clearInterval(_intervalId)
        set({ ...initialState, _intervalId: null })
      },

      lap() {
        const { status, elapsedMs, laps, lastLapTotalMs } = get()
        if (status !== 'running' || laps.length >= MAX_LAPS) return

        const totalMs = Date.now() - get().startTime
        const lapMs = totalMs - lastLapTotalMs

        const newLap = {
          id: Date.now(),
          number: laps.length + 1,
          lapMs,
          totalMs,
        }

        set({ laps: [...laps, newLap], lastLapTotalMs: totalMs })
      },

      saveSession(label) {
        const { elapsedMs, laps } = get()
        return {
          id: Date.now(),
          label: label || '',
          totalMs: elapsedMs,
          laps: [...laps],
          date: new Date().toISOString(),
        }
      },

      getLapStats() {
        const { laps } = get()
        const completed = laps.filter((l) => l.number !== undefined)
        if (completed.length === 0) return { bestId: null, worstId: null }
        let best = completed[0]
        let worst = completed[0]
        for (const l of completed) {
          if (l.lapMs < best.lapMs) best = l
          if (l.lapMs > worst.lapMs) worst = l
        }
        return { bestId: best.id, worstId: worst.id }
      },
    }),
    {
      name: 'pyxtimer_stopwatch_state',
      partialize: (state) => ({
        elapsedMs: state.status === 'stopped' ? state.elapsedMs : 0,
        laps: state.status === 'stopped' ? state.laps : [],
        lastLapTotalMs: state.status === 'stopped' ? state.lastLapTotalMs : 0,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.status = state.elapsedMs > 0 ? 'stopped' : 'idle'
          state._intervalId = null
          state.startTime = null
        }
      },
    }
  )
)
