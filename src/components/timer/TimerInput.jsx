import { useState, useRef, useCallback, useEffect } from 'react'
import { hmsToMs, msToHMS } from '../../utils/timeFormat'

function TimeField({ value, onChange, onNext, onPrev, label, max }) {
  const inputRef = useRef(null)
  const [focused, setFocused] = useState(false)

  const clamp = (v) => Math.max(0, Math.min(max, v))

  const handleChange = (e) => {
    const raw = e.target.value.replace(/\D/g, '').slice(-2)
    const num = clamp(Number(raw))
    onChange(num)
    if (raw.length === 2 && onNext) onNext()
  }

  const handleWheel = (e) => {
    e.preventDefault()
    onChange(clamp(value + (e.deltaY < 0 ? 1 : -1)))
  }

  const handleKey = (e) => {
    if (e.key === 'ArrowUp') { e.preventDefault(); onChange(clamp(value + 1)) }
    else if (e.key === 'ArrowDown') { e.preventDefault(); onChange(clamp(value - 1)) }
    else if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); onNext?.() }
    else if (e.key === 'Tab' && e.shiftKey) { e.preventDefault(); onPrev?.() }
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <input
        ref={inputRef}
        type="text"
        inputMode="numeric"
        value={String(value).padStart(2, '0')}
        onChange={handleChange}
        onFocus={() => { setFocused(true); inputRef.current?.select() }}
        onBlur={() => setFocused(false)}
        onWheel={handleWheel}
        onKeyDown={handleKey}
        className={`time-display w-24 sm:w-28 text-center text-5xl sm:text-6xl font-bold bg-transparent border-b-2 outline-none transition-colors duration-150 rounded-none tabular-nums ${
          focused
            ? 'border-indigo-500 text-indigo-500 dark:text-indigo-400'
            : 'border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300'
        }`}
        aria-label={label}
        maxLength={2}
      />
      <span className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">
        {label}
      </span>
    </div>
  )
}

export function TimerInput({ durationMs, onSet }) {
  const { hours, minutes, seconds } = msToHMS(durationMs)
  const [h, setH] = useState(hours)
  const [m, setM] = useState(minutes)
  const [s, setS] = useState(seconds)

  // Sync local fields when durationMs changes externally (e.g. preset click)
  useEffect(() => {
    const { hours, minutes, seconds } = msToHMS(durationMs)
    setH(hours)
    setM(minutes)
    setS(seconds)
  }, [durationMs])

  const refs = [useRef(null), useRef(null), useRef(null)]

  const commit = useCallback((nh, nm, ns) => {
    onSet(hmsToMs(nh, nm, ns))
  }, [onSet])

  return (
    <div className="flex items-start gap-2 sm:gap-3 justify-center py-6">
      <TimeField
        value={h} max={99} label="Hours"
        onChange={(v) => { setH(v); commit(v, m, s) }}
        onNext={() => refs[1].current?.querySelector('input')?.focus()}
      />
      <span className="time-display text-5xl sm:text-6xl font-bold text-slate-400 dark:text-slate-500 select-none mt-0.5">:</span>
      <TimeField
        value={m} max={59} label="Minutes"
        onChange={(v) => { setM(v); commit(h, v, s) }}
        onNext={() => refs[2].current?.querySelector('input')?.focus()}
        onPrev={() => refs[0].current?.querySelector('input')?.focus()}
      />
      <span className="time-display text-5xl sm:text-6xl font-bold text-slate-400 dark:text-slate-500 select-none mt-0.5">:</span>
      <TimeField
        value={s} max={59} label="Seconds"
        onChange={(v) => { setS(v); commit(h, m, v) }}
        onPrev={() => refs[1].current?.querySelector('input')?.focus()}
      />
    </div>
  )
}
