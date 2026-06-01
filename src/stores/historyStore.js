import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_HISTORY = 100

export const useHistoryStore = create(
  persist(
    (set, get) => ({
      stopwatchSessions: [],
      timerSessions: [],

      addStopwatchSession(session) {
        const { stopwatchSessions } = get()
        const updated = [session, ...stopwatchSessions].slice(0, MAX_HISTORY)
        set({ stopwatchSessions: updated })
      },

      addTimerSession(session) {
        const { timerSessions } = get()
        const updated = [session, ...timerSessions].slice(0, MAX_HISTORY)
        set({ timerSessions: updated })
      },

      deleteSession(type, id) {
        if (type === 'stopwatch') {
          set({ stopwatchSessions: get().stopwatchSessions.filter((s) => s.id !== id) })
        } else {
          set({ timerSessions: get().timerSessions.filter((s) => s.id !== id) })
        }
      },

      clearAll(type) {
        if (type === 'stopwatch') set({ stopwatchSessions: [] })
        else if (type === 'timer') set({ timerSessions: [] })
        else set({ stopwatchSessions: [], timerSessions: [] })
      },

      searchSessions(type, query) {
        const q = query.toLowerCase()
        const sessions = type === 'stopwatch' ? get().stopwatchSessions : get().timerSessions
        if (!q) return sessions
        return sessions.filter((s) =>
          (s.label || '').toLowerCase().includes(q)
        )
      },

      exportCSV(type) {
        if (type === 'stopwatch') {
          const sessions = get().stopwatchSessions
          const rows = [['Date', 'Label', 'Total Time (ms)', 'Laps Count']]
          for (const s of sessions) {
            rows.push([s.date, s.label || 'Stopwatch Session', s.totalMs, s.laps?.length || 0])
          }
          return rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')
        } else {
          const sessions = get().timerSessions
          const rows = [['Date', 'Label', 'Duration (ms)', 'Status']]
          for (const s of sessions) {
            rows.push([s.date, s.label || `Timer Session`, s.durationMs, s.status])
          }
          return rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')
        }
      },

      exportJSON() {
        const { stopwatchSessions, timerSessions } = get()
        return JSON.stringify({ stopwatchSessions, timerSessions }, null, 2)
      },

      importJSON(data) {
        try {
          const parsed = JSON.parse(data)
          if (Array.isArray(parsed.stopwatchSessions)) {
            set({ stopwatchSessions: parsed.stopwatchSessions.slice(0, MAX_HISTORY) })
          }
          if (Array.isArray(parsed.timerSessions)) {
            set({ timerSessions: parsed.timerSessions.slice(0, MAX_HISTORY) })
          }
          return { success: true }
        } catch {
          return { success: false, error: 'Invalid JSON format' }
        }
      },
    }),
    {
      name: 'pyxtimer_history',
      partialize: (state) => ({
        stopwatchSessions: state.stopwatchSessions,
        timerSessions: state.timerSessions,
      }),
    }
  )
)
