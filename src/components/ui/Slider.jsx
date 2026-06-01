export function Slider({ value, onChange, min = 0, max = 100, step = 1, label, id }) {
  const pct = ((value - min) / (max - min)) * 100

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <div className="flex justify-between items-center">
          <label htmlFor={id} className="label">{label}</label>
          <span className="text-sm text-slate-500 dark:text-slate-400 font-mono">
            {Math.round(value * (id === 'volume' ? 100 : 1))}{id === 'volume' ? '%' : ''}
          </span>
        </div>
      )}
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer bg-slate-200 dark:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500"
        style={{
          background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${pct}%, transparent ${pct}%)`,
        }}
      />
    </div>
  )
}
