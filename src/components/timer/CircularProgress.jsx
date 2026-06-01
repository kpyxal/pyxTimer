// Uses a unitless viewBox so the ring scales with its CSS container size.
// r=44 → inner edge at r≈42 → inner diameter ≈ 84 % of container width.
export function CircularProgress({ remaining, total, color }) {
  const r = 44
  const circ = 2 * Math.PI * r
  const progress = total > 0 ? Math.max(0, remaining / total) : 1
  const offset = circ * (1 - progress)

  return (
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full"
      aria-hidden="true"
      style={{ transform: 'rotate(-90deg)' }}
    >
      {/* Track */}
      <circle
        cx="50" cy="50" r={r}
        fill="none" strokeWidth="3.5"
        className="stroke-slate-100 dark:stroke-slate-800"
      />
      {/* Progress arc */}
      <circle
        cx="50" cy="50" r={r}
        fill="none" strokeWidth="3.5"
        stroke={color}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.25s ease, stroke 0.4s ease' }}
      />
    </svg>
  )
}
