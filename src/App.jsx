import { useEffect } from 'react'
import { useStopwatch } from './hooks/useStopwatch'
import Timer from './components/Timer'
import Controls from './components/Controls'
import TakesList from './components/TakesList'
import ShortcutsHint from './components/ShortcutsHint'

export default function App() {
  const { running, takes, toggle, reset, addTake, announcement, getElapsedMs } = useStopwatch()

  // Keyboard shortcuts: Space = start/pause, L = take, R = reset.
  // These callbacks are stable (wrapped in useCallback in the hook), so
  // this effect registers the listener once and doesn't re-run per frame.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return
      if (e.code === 'Space') {
        e.preventDefault()
        toggle()
      } else if (e.key.toLowerCase() === 'l') {
        addTake()
      } else if (e.key.toLowerCase() === 'r') {
        reset()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [toggle, addTake, reset])

  return (
    <div className="min-h-screen bg-ink-950 text-cream font-body flex flex-col items-center px-6 py-12">
      {/* ARIA live region for screen readers — visually hidden */}
      <div aria-live="polite" className="sr-only">
        {announcement}
      </div>

      <header className="w-full max-w-md text-center mb-8">
        <h1 className="font-mono text-2xl font-bold text-rec-500">Take.</h1>
        <p className="font-body text-xs text-fog mt-1">A scene timer for filmmakers</p>
      </header>

      <Timer running={running} getElapsedMs={getElapsedMs} />

      <Controls running={running} onToggle={toggle} onTake={() => addTake()} onReset={reset} />

      <ShortcutsHint />

      <div className="w-full max-w-md">
        <TakesList takes={takes} />
      </div>

      <footer className="mt-12 font-body text-xs text-fog text-center">
        Take — Task 2, Web Development Internship @ SkillCraft Technology.
      </footer>
    </div>
  )
}
