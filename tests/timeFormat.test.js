import { describe, it, expect } from 'vitest'
import { formatStopwatch, formatTimer, msToHMS, hmsToMs, formatDuration } from '../src/utils/timeFormat'

describe('formatStopwatch', () => {
  it('formats 0ms as 00:00:00.00', () => {
    expect(formatStopwatch(0)).toBe('00:00:00.00')
  })

  it('formats 1000ms as 00:00:01.00', () => {
    expect(formatStopwatch(1000)).toBe('00:00:01.00')
  })

  it('formats 3661000ms as 01:01:01.00', () => {
    expect(formatStopwatch(3661000)).toBe('01:01:01.00')
  })

  it('formats without ms when showMs=false', () => {
    expect(formatStopwatch(1000, false)).toBe('00:00:01')
  })

  it('formats large values > 1 hour', () => {
    expect(formatStopwatch(7261000)).toBe('02:01:01.00')
  })

  it('formats centiseconds correctly', () => {
    expect(formatStopwatch(1234)).toBe('00:00:01.23')
  })

  it('formats 59999ms correctly', () => {
    expect(formatStopwatch(59999)).toBe('00:00:59.99')
  })
})

describe('formatTimer', () => {
  it('formats 0ms as 00:00:00', () => {
    expect(formatTimer(0)).toBe('00:00:00')
  })

  it('formats 60000ms as 00:01:00', () => {
    expect(formatTimer(60000)).toBe('00:01:00')
  })

  it('formats 3600000ms as 01:00:00', () => {
    expect(formatTimer(3600000)).toBe('01:00:00')
  })

  it('formats 90500ms correctly', () => {
    expect(formatTimer(90500)).toBe('00:01:31')
  })
})

describe('msToHMS', () => {
  it('converts 3661000ms to 1h 1m 1s', () => {
    const { hours, minutes, seconds } = msToHMS(3661000)
    expect(hours).toBe(1)
    expect(minutes).toBe(1)
    expect(seconds).toBe(1)
  })

  it('converts 0ms to 0h 0m 0s', () => {
    const { hours, minutes, seconds } = msToHMS(0)
    expect(hours).toBe(0)
    expect(minutes).toBe(0)
    expect(seconds).toBe(0)
  })
})

describe('hmsToMs', () => {
  it('converts 1h 1m 1s to 3661000ms', () => {
    expect(hmsToMs(1, 1, 1)).toBe(3661000)
  })

  it('converts 0h 5m 0s to 300000ms', () => {
    expect(hmsToMs(0, 5, 0)).toBe(300000)
  })
})

describe('formatDuration', () => {
  it('formats 3600000ms as 1h', () => {
    expect(formatDuration(3600000)).toBe('1h')
  })

  it('formats 90000ms as 1m 30s', () => {
    expect(formatDuration(90000)).toBe('1m 30s')
  })

  it('formats 0ms as 0s', () => {
    expect(formatDuration(0)).toBe('0s')
  })
})
