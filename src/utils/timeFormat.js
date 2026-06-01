export function formatStopwatch(ms, showMs = true) {
  const totalCs = Math.floor(ms / 10)
  const cs = totalCs % 100
  const totalSec = Math.floor(totalCs / 100)
  const sec = totalSec % 60
  const totalMin = Math.floor(totalSec / 60)
  const min = totalMin % 60
  const hr = Math.floor(totalMin / 60)

  const pad = (n, d = 2) => String(n).padStart(d, '0')

  if (showMs) {
    return `${pad(hr)}:${pad(min)}:${pad(sec)}.${pad(cs)}`
  }
  return `${pad(hr)}:${pad(min)}:${pad(sec)}`
}

export function formatTimer(ms) {
  const totalSec = Math.ceil(ms / 1000)
  const sec = totalSec % 60
  const totalMin = Math.floor(totalSec / 60)
  const min = totalMin % 60
  const hr = Math.floor(totalMin / 60)
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(hr)}:${pad(min)}:${pad(sec)}`
}

export function msToHMS(ms) {
  const totalSec = Math.floor(ms / 1000)
  return {
    hours: Math.floor(totalSec / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  }
}

export function hmsToMs(hours, minutes, seconds) {
  return (Number(hours) * 3600 + Number(minutes) * 60 + Number(seconds)) * 1000
}

export function formatDuration(ms) {
  const { hours, minutes, seconds } = msToHMS(ms)
  const parts = []
  if (hours > 0) parts.push(`${hours}h`)
  if (minutes > 0) parts.push(`${minutes}m`)
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`)
  return parts.join(' ')
}

export function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }) +
    ' ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
}
