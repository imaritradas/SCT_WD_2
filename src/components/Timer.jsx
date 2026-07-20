import { useEffect, useState } from 'react'
import { formatTime } from '../utils/formatTime'

// This component owns its own requestAnimationFrame loop and its own local
// state. That's deliberate: it's the only part of the UI that re-renders
// every frame. Everything else (buttons, takes list) only re-renders when
// something discrete actually changes (start/pause/take/reset).
export default function Timer({ running, getElapsedMs }) {
  const [displayMs, setDisplayMs] = useState(getElapsedMs())

  useEffect(() => {
    if (!running) {
      setDisplayMs(getElapsedMs())
      return
    }
    let raf
    const tick = () => {
      setDisplayMs(getElapsedMs())
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [running, getElapsedMs])

  const size = 240
  const stroke = 6
  const r = size / 2 - stroke / 2
  const circumference = 2 * Math.PI * r
  const progress = (displayMs % 60000) / 60000 // loops every minute
  const dashoffset = circumference * (1 - progress)

  return (
    <div className="relative w-60 h-60 sm:w-64 sm:h-64 mx-auto">
      <svg viewBox={`0 0 ${size} ${size}`} className="absolute inset-0 -rotate-90 w-full h-full">
        <circle stroke="#2A2A30" fill="transparent" strokeWidth={stroke} r={r} cx={size / 2} cy={size / 2} />
        <circle
          stroke="#E63946"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          r={r}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={dashoffset}
          style={{ transition: 'stroke-dashoffset 0.1s linear' }}
        />
      </svg>

      {/* REC indicator is positioned independently so it never affects
          where the digits sit — this is what was causing the misalignment
          before: it used to share a flex box with the digits, so the
          digit block physically moved depending on running/paused state. */}
      {running && (
        <div className="absolute top-8 left-0 right-0 flex items-center justify-center gap-1.5 text-rec-500 text-xs font-body font-semibold tracking-widest">
          <span className="w-2 h-2 rounded-full bg-rec-500 animate-pulse" />
          REC
        </div>
      )}

      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-3xl sm:text-4xl text-cream tabular-nums tracking-tight">
          {formatTime(displayMs)}
        </span>
      </div>
    </div>
  )
}
