import { formatStopwatch, formatTimer, formatDate } from './timeFormat'

export function exportStopwatchCSV(sessions) {
  const maxLaps = Math.max(0, ...sessions.map((s) => s.laps?.length || 0))
  const lapHeaders = Array.from({ length: maxLaps }, (_, i) => `Lap ${i + 1}`)
  const headers = ['Date', 'Label', 'Total Time', 'Laps Count', ...lapHeaders]

  const rows = sessions.map((s) => {
    const base = [
      formatDate(s.date),
      s.label || 'Stopwatch Session',
      formatStopwatch(s.totalMs, false),
      s.laps?.length || 0,
    ]
    const lapTimes = (s.laps || []).map((l) => formatStopwatch(l.lapMs, false))
    while (lapTimes.length < maxLaps) lapTimes.push('')
    return [...base, ...lapTimes]
  })

  return [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')
}

export function exportTimerCSV(sessions) {
  const headers = ['Date', 'Label', 'Duration Set', 'Status']
  const rows = sessions.map((s) => [
    formatDate(s.date),
    s.label || formatTimer(s.durationMs),
    formatTimer(s.durationMs),
    s.status,
  ])
  return [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n')
}

export function downloadCSV(content, filename) {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

export function downloadJSON(content, filename) {
  const blob = new Blob([content], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
