import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { act } from '@testing-library/react'

// We test the store logic directly
describe('Stopwatch store logic', () => {
  let store

  beforeEach(async () => {
    // Reset modules to get a fresh store
    vi.useFakeTimers()
    const { useStopwatchStore } = await import('../src/stores/stopwatchStore')
    // Reset to initial state
    useStopwatchStore.setState({
      status: 'idle',
      elapsedMs: 0,
      laps: [],
      startTime: null,
      lastLapTotalMs: 0,
      _intervalId: null,
    })
    store = useStopwatchStore
  })

  afterEach(() => {
    vi.useRealTimers()
    const { _intervalId } = store.getState()
    if (_intervalId) clearInterval(_intervalId)
  })

  it('initial state is idle with 0ms', () => {
    expect(store.getState().status).toBe('idle')
    expect(store.getState().elapsedMs).toBe(0)
  })

  it('start changes status to running', () => {
    act(() => store.getState().start())
    expect(store.getState().status).toBe('running')
  })

  it('stop changes status to stopped', () => {
    act(() => store.getState().start())
    act(() => store.getState().stop())
    expect(store.getState().status).toBe('stopped')
  })

  it('reset clears elapsed and laps', () => {
    act(() => store.getState().start())
    act(() => store.getState().stop())
    act(() => store.getState().reset())
    expect(store.getState().status).toBe('idle')
    expect(store.getState().elapsedMs).toBe(0)
    expect(store.getState().laps).toHaveLength(0)
  })

  it('lap adds entry to laps array', () => {
    act(() => store.getState().start())
    vi.advanceTimersByTime(1000)
    act(() => store.getState().lap())
    expect(store.getState().laps).toHaveLength(1)
  })

  it('lap calculates lapMs correctly', () => {
    act(() => {
      store.setState({ startTime: Date.now() - 5000, status: 'running', lastLapTotalMs: 0 })
    })
    vi.advanceTimersByTime(0)
    act(() => store.getState().lap())
    const laps = store.getState().laps
    expect(laps[0].lapMs).toBeGreaterThan(0)
  })

  it('lap does not add if status is not running', () => {
    act(() => store.getState().lap())
    expect(store.getState().laps).toHaveLength(0)
  })

  it('getLapStats identifies best and worst laps', () => {
    const laps = [
      { id: 1, number: 1, lapMs: 5000, totalMs: 5000 },
      { id: 2, number: 2, lapMs: 3000, totalMs: 8000 },
      { id: 3, number: 3, lapMs: 7000, totalMs: 15000 },
    ]
    act(() => store.setState({ laps }))
    const { bestId, worstId } = store.getState().getLapStats()
    expect(bestId).toBe(2)
    expect(worstId).toBe(3)
  })

  it('getLapStats returns null when no laps', () => {
    const { bestId, worstId } = store.getState().getLapStats()
    expect(bestId).toBeNull()
    expect(worstId).toBeNull()
  })

  it('max 99 laps enforced', () => {
    const laps = Array.from({ length: 99 }, (_, i) => ({
      id: i, number: i + 1, lapMs: 1000, totalMs: (i + 1) * 1000
    }))
    act(() => store.setState({ laps, status: 'running', startTime: Date.now() - 100000, lastLapTotalMs: 99000 }))
    act(() => store.getState().lap())
    expect(store.getState().laps).toHaveLength(99)
  })
})
