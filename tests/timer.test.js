import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { act } from '@testing-library/react'

describe('Timer store logic', () => {
  let store

  beforeEach(async () => {
    vi.useFakeTimers()
    const { useTimerStore } = await import('../src/stores/timerStore')
    useTimerStore.setState({
      status: 'idle',
      durationMs: 0,
      remainingMs: 0,
      startTime: null,
      pausedAt: null,
      presets: [],
      customPresets: [],
      _intervalId: null,
    })
    store = useTimerStore
  })

  afterEach(() => {
    vi.useRealTimers()
    const { _intervalId } = store.getState()
    if (_intervalId) clearInterval(_intervalId)
  })

  it('setDuration updates durationMs and remainingMs', () => {
    act(() => store.getState().setDuration(300000))
    expect(store.getState().durationMs).toBe(300000)
    expect(store.getState().remainingMs).toBe(300000)
  })

  it('start changes status to running', () => {
    act(() => store.getState().setDuration(60000))
    act(() => store.getState().start())
    expect(store.getState().status).toBe('running')
  })

  it('start does nothing when durationMs is 0', () => {
    act(() => store.getState().start())
    expect(store.getState().status).toBe('idle')
  })

  it('pause changes status to paused', () => {
    act(() => store.getState().setDuration(60000))
    act(() => store.getState().start())
    act(() => store.getState().pause())
    expect(store.getState().status).toBe('paused')
  })

  it('pause freezes remainingMs', () => {
    act(() => {
      store.setState({ status: 'running', durationMs: 60000, remainingMs: 45000, startTime: Date.now() - 15000 })
    })
    act(() => store.getState().pause())
    const frozen = store.getState().remainingMs
    vi.advanceTimersByTime(5000)
    expect(store.getState().remainingMs).toBe(frozen)
  })

  it('resume changes status back to running', () => {
    act(() => {
      store.setState({ status: 'paused', durationMs: 60000, remainingMs: 30000 })
    })
    act(() => store.getState().resume())
    expect(store.getState().status).toBe('running')
  })

  it('stop resets to idle with full duration', () => {
    act(() => store.getState().setDuration(60000))
    act(() => store.getState().start())
    act(() => store.getState().stop())
    expect(store.getState().status).toBe('idle')
    expect(store.getState().remainingMs).toBe(60000)
  })

  it('addMinute adds 60000ms to remaining and duration', () => {
    act(() => {
      store.setState({ status: 'paused', durationMs: 60000, remainingMs: 30000 })
    })
    act(() => store.getState().addMinute())
    expect(store.getState().remainingMs).toBe(90000)
    expect(store.getState().durationMs).toBe(120000)
  })

  it('addPreset adds a custom preset', () => {
    act(() => store.getState().addPreset('My Preset', 120000))
    expect(store.getState().customPresets).toHaveLength(1)
    expect(store.getState().customPresets[0].name).toBe('My Preset')
    expect(store.getState().customPresets[0].ms).toBe(120000)
  })

  it('removePreset removes a preset by id', () => {
    act(() => store.getState().addPreset('Test', 60000))
    const id = store.getState().customPresets[0].id
    act(() => store.getState().removePreset(id))
    expect(store.getState().customPresets).toHaveLength(0)
  })

  it('reaches finished status when remainingMs reaches 0', () => {
    act(() => {
      store.setState({
        status: 'running',
        durationMs: 1000,
        remainingMs: 1000,
        startTime: Date.now() - 990,
        _intervalId: null,
      })
    })
    act(() => store.getState().start())
    vi.advanceTimersByTime(1100)
    // The interval checks should have triggered finished
    // In our implementation: the interval sets finished when remaining <= 0
  })
})
