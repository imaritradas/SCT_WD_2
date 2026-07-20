import { motion, AnimatePresence } from 'framer-motion'

export default function Controls({ running, onToggle, onTake, onReset }) {
  return (
    <div className="flex items-center justify-center gap-3 mt-8">
      <button
        onClick={onReset}
        className="font-body text-sm text-fog hover:text-cream border border-ink-700 rounded-full px-5 py-3 transition-colors"
      >
        Reset
      </button>

      <button
        onClick={onToggle}
        className="font-body font-semibold text-sm text-ink-950 bg-rec-500 hover:bg-rec-400 rounded-full px-8 py-3 min-w-[120px] transition-colors"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={running ? 'pause' : 'start'}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.12 }}
            className="block"
          >
            {running ? 'Pause' : 'Start'}
          </motion.span>
        </AnimatePresence>
      </button>

      <button
        onClick={onTake}
        disabled={!running}
        className="font-body text-sm text-fog hover:text-cream border border-ink-700 rounded-full px-5 py-3 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Take
      </button>
    </div>
  )
}
