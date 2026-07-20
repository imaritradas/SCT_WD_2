import { motion, AnimatePresence } from 'framer-motion'
import { formatDelta, formatTime } from '../utils/formatTime'

export default function TakesList({ takes }) {
  if (takes.length === 0) {
    return (
      <p className="font-body text-sm text-fog text-center mt-10">
        No takes yet — hit Take (or press L) once you're rolling.
      </p>
    )
  }

  const fastest = takes.length >= 3 ? Math.min(...takes.map((t) => t.lapMs)) : null
  const slowest = takes.length >= 3 ? Math.max(...takes.map((t) => t.lapMs)) : null
  const avg = takes.reduce((sum, t) => sum + t.lapMs, 0) / takes.length

  return (
    <div className="mt-10">
      <div className="flex justify-between items-baseline mb-3 px-1">
        <h3 className="font-body text-sm text-fog uppercase tracking-wide">Takes</h3>
        <span className="font-body text-xs text-fog">avg {formatDelta(avg)}</span>
      </div>

      <ul className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {[...takes].reverse().map((t, i) => {
            const takeNumber = takes.length - i
            const isFastest = fastest !== null && t.lapMs === fastest
            const isSlowest = slowest !== null && t.lapMs === slowest
            return (
              <motion.li
                key={t.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className={`flex items-center justify-between gap-2 rounded-lg px-3 py-2 font-mono text-sm ${
                  isFastest
                    ? 'bg-green-500/10 text-green-400'
                    : isSlowest
                      ? 'bg-rec-500/10 text-rec-400'
                      : 'bg-ink-800 text-cream'
                }`}
              >
                <span className="font-body text-xs text-fog shrink-0">Take {takeNumber}</span>
                <span>{formatDelta(t.lapMs)}</span>
                <span className="text-xs text-fog">{formatTime(t.splitMs)}</span>
              </motion.li>
            )
          })}
        </AnimatePresence>
      </ul>
    </div>
  )
}
