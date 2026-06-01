import { motion, AnimatePresence } from 'framer-motion'
import { Bell } from 'lucide-react'
import { Button } from '../ui/Button'

export function TimerAlert({ isVisible, onDismiss, onRestart }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="card p-8 flex flex-col items-center gap-6 max-w-sm w-full mx-4 text-center"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
              className="w-20 h-20 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center"
            >
              <Bell size={36} className="text-indigo-500 dark:text-indigo-400" />
            </motion.div>

            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-1">⏰ Time's up!</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">Your timer has finished.</p>
            </div>

            <div className="flex gap-3 w-full">
              <Button variant="secondary" fullWidth onClick={onRestart}>
                Restart
              </Button>
              <Button variant="primary" fullWidth onClick={onDismiss}>
                Dismiss
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
