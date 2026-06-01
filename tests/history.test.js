import { describe, it, expect, beforeEach } from 'vitest'
import { act } from '@testing-library/react'

describe('History store logic', () => {
  let store

  beforeEach(async () => {
    const { useHistoryStore } = await import('../src/stores/historyStore')
    useHistoryStore.setState({ stopwatchSessions: [], timerSessions: [] })
    store = useHistoryStore
  })

  const makeSwSession = (label = '', laps = 0) => ({
    id: Date.now() + Math.random(),
    label,
    totalMs: 60000,
    laps: Array.from({ length: laps }, (_, i) => ({ id: i, number: i + 1, lapMs: 10000, totalMs: (i + 1) * 10000 })),
    date: new Date().toISOString(),
  })

  const makeTimerSession = (label = '') => ({
    id: Date.now() + Math.random(),
    label,
    durationMs: 300000,
    status: 'completed',
    date: new Date().toISOString(),
  })

  it('addStopwatchSession saves to stopwatchSessions', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession('Run')))
    expect(store.getState().stopwatchSessions).toHaveLength(1)
    expect(store.getState().stopwatchSessions[0].label).toBe('Run')
  })

  it('addTimerSession saves to timerSessions', () => {
    act(() => store.getState().addTimerSession(makeTimerSession('Pomodoro')))
    expect(store.getState().timerSessions).toHaveLength(1)
  })

  it('max 100 items enforced — oldest removed', () => {
    for (let i = 0; i < 101; i++) {
      act(() => store.getState().addStopwatchSession(makeSwSession(`Session ${i}`)))
    }
    expect(store.getState().stopwatchSessions).toHaveLength(100)
    // Newest should be at index 0
    expect(store.getState().stopwatchSessions[0].label).toBe('Session 100')
  })

  it('deleteSession removes correct item', () => {
    const s = makeSwSession('ToDelete')
    act(() => store.getState().addStopwatchSession(s))
    act(() => store.getState().deleteSession('stopwatch', s.id))
    expect(store.getState().stopwatchSessions).toHaveLength(0)
  })

  it('clearAll empties array for given type', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession()))
    act(() => store.getState().addTimerSession(makeTimerSession()))
    act(() => store.getState().clearAll('stopwatch'))
    expect(store.getState().stopwatchSessions).toHaveLength(0)
    expect(store.getState().timerSessions).toHaveLength(1)
  })

  it('clearAll with null clears both arrays', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession()))
    act(() => store.getState().addTimerSession(makeTimerSession()))
    act(() => store.getState().clearAll(null))
    expect(store.getState().stopwatchSessions).toHaveLength(0)
    expect(store.getState().timerSessions).toHaveLength(0)
  })

  it('searchSessions filters by label', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession('Morning run')))
    act(() => store.getState().addStopwatchSession(makeSwSession('Evening walk')))
    const results = store.getState().searchSessions('stopwatch', 'morning')
    expect(results).toHaveLength(1)
    expect(results[0].label).toBe('Morning run')
  })

  it('searchSessions returns all when query is empty', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession('A')))
    act(() => store.getState().addStopwatchSession(makeSwSession('B')))
    const results = store.getState().searchSessions('stopwatch', '')
    expect(results).toHaveLength(2)
  })

  it('exportCSV returns valid CSV string for stopwatch', () => {
    act(() => store.getState().addStopwatchSession(makeSwSession('Test', 2)))
    const csv = store.getState().exportCSV('stopwatch')
    expect(typeof csv).toBe('string')
    expect(csv).toContain('Label')
    expect(csv).toContain('Test')
  })

  it('exportJSON returns valid JSON', () => {
    act(() => store.getState().addTimerSession(makeTimerSession('Pomodoro')))
    const json = store.getState().exportJSON()
    const parsed = JSON.parse(json)
    expect(parsed).toHaveProperty('timerSessions')
    expect(parsed.timerSessions[0].label).toBe('Pomodoro')
  })
})
