export default function ShortcutsHint() {
  const shortcuts = [
    ['Space', 'Start / Pause'],
    ['L', 'Take'],
    ['R', 'Reset'],
  ]

  return (
    <div className="flex items-center justify-center gap-3 mt-6 flex-wrap">
      {shortcuts.map(([key, label]) => (
        <span
          key={key}
          className="font-body text-[10px] flex items-center gap-1.5 text-fog border border-ink-700 rounded-full px-2.5 py-1"
        >
          <kbd className="font-mono px-1.5 py-0.5 rounded bg-ink-800 text-cream">{key}</kbd>
          {label}
        </span>
      ))}
    </div>
  )
}
