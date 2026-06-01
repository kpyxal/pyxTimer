import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSettingsStore } from '../../stores/settingsStore'
import { hmsToMs } from '../../utils/timeFormat'

export function PresetButtons({ presets, customPresets = [], onSelect, onAddCustom, onRemoveCustom }) {
  const visiblePresets = useSettingsStore((s) => s.timer.visiblePresets)
  const [longPressId, setLongPressId] = useState(null)
  const [pressTimer, setPressTimer] = useState(null)

  const handleMouseDown = (id) => {
    const t = setTimeout(() => setLongPressId(id), 600)
    setPressTimer(t)
  }

  const handleMouseUp = () => {
    if (pressTimer) { clearTimeout(pressTimer); setPressTimer(null) }
  }

  const visible = presets.filter((p) => visiblePresets.includes(p.id))

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-wrap gap-2 justify-center">
        {visible.map((p) => (
          <motion.button
            key={p.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(p.ms)}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-slate-100 hover:bg-indigo-100 dark:bg-slate-800 dark:hover:bg-indigo-900/30 text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors border border-slate-200 dark:border-slate-700"
          >
            {p.name}
          </motion.button>
        ))}

        {/* Custom presets */}
        <AnimatePresence>
          {customPresets.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative"
            >
              <button
                onMouseDown={() => handleMouseDown(p.id)}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={() => handleMouseDown(p.id)}
                onTouchEnd={handleMouseUp}
                onClick={() => longPressId !== p.id && onSelect(p.ms)}
                className="px-3 py-1.5 text-sm font-medium rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-200 dark:hover:bg-indigo-800/50 transition-colors"
              >
                {p.name}
              </button>
              {longPressId === p.id && (
                <button
                  onClick={() => { onRemoveCustom(p.id); setLongPressId(null) }}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                  aria-label="Delete preset"
                >
                  <X size={10} />
                </button>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
