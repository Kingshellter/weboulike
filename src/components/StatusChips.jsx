export default function StatusChips({ strength = 0, vulnerable = 0, weak = 0, freeNext = false }) {
  const chips = []
  if (strength > 0) chips.push({ k: 'str', label: `💪 STR ${strength}`, cls: 'bg-orange-700/60 border-orange-300/50' })
  if (vulnerable > 0) chips.push({ k: 'vul', label: `💢 VUL ${vulnerable}`, cls: 'bg-rose-700/60 border-rose-300/50' })
  if (weak > 0) chips.push({ k: 'weak', label: `🥀 WEAK ${weak}`, cls: 'bg-violet-700/60 border-violet-300/50' })
  if (freeNext) chips.push({ k: 'free', label: '🔮 NEXT 0', cls: 'bg-purple-700/60 border-purple-300/50' })
  if (chips.length === 0) return <div className="h-5" />
  return (
    <div className="flex flex-wrap gap-1 justify-center mt-1">
      {chips.map((c) => (
        <span
          key={c.k}
          className={['text-[11px] px-2 py-0.5 rounded-full border', c.cls].join(' ')}
        >
          {c.label}
        </span>
      ))}
    </div>
  )
}
