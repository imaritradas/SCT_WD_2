import { useCallback, useRef, useState } from 'react'

// Drift-free stopwatch: elapsed time is always computed from real
// timestamps (performance.now()), never by counting ticks. This means it
// can't silently lose time if a tick is delayed or skipped (e.g. a
// backgrounded tab) — the next read simply recalculates the correct value.
//
// Important design choice: elapsed time is NOT stored as React state here.
// It's exposed as `getElapsedMs()`, a plain function reading two refs. If
// we stored it as state instead, updating it every animation frame would
// re-render this hook's entire consumer tree (controls, takes list, etc.)
// 60 times a second. Instead, only the Timer component (which needs to
// visually tick) reads getElapsedMs() inside its own animation loop.
export function useStopwatch() {
  const [running, setRunning] = useState(false)
  const [takes, setTakes] = useState([])
  const [announcement, setAnnouncement] = useState('')

  const accumulatedRef = useRef(0) // time banked from previous run segments
  const startRef = useRef(0) // performance.now() at the last Start/Resume

  const getElapsedMs = useCallback(() => {
    if (!running) return accumulatedRef.current
    return accumulatedRef.current + (performance.now() - startRef.current)
  }, [running])

  const start = useCallback(() => {
    setRunning((prev) => {
      if (prev) return prev
      startRef.current = performance.now()
      setAnnouncement('Timer started')
      return true
    })
  }, [])

  const pause = useCallback(() => {
    setRunning((prev) => {
      if (!prev) return prev
      accumulatedRef.current += performance.now() - startRef.current
      setAnnouncement('Timer paused')
      return false
    })
  }, [])

  const toggle = useCallback(() => {
    running ? pause() : start()
  }, [running, start, pause])

  const reset = useCallback(() => {
    accumulatedRef.current = 0
    startRef.current = 0
    setRunning(false)
    setTakes([])
    setAnnouncement('Timer reset')
  }, [])

  const addTake = useCallback(
    (label = '') => {
      setTakes((prev) => {
        if (!running) return prev
        const splitMs = accumulatedRef.current + (performance.now() - startRef.current)
        const lastSplit = prev.length > 0 ? prev[prev.length - 1].splitMs : 0
        const lapMs = splitMs - lastSplit
        setAnnouncement(`Take ${prev.length + 1} recorded`)
        return [...prev, { id: `${Date.now()}-${Math.random()}`, label, lapMs, splitMs }]
      })
    },
    [running],
  )

  return { running, takes, start, pause, toggle, reset, addTake, announcement, getElapsedMs }
}
