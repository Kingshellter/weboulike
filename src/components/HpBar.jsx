export default function HpBar({ hp, max }) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100))
  let color = 'bg-emerald-500'
  if (pct < 60) color = 'bg-yellow-400'
  if (pct < 30) color = 'bg-red-500'
  return (
    <div className="w-44 h-4 rounded-full bg-black/60 border border-white/20 overflow-hidden relative">
      <div
        className={['h-full transition-all duration-300', color].join(' ')}
        style={{ width: `${pct}%` }}
      />
      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow">
        {hp} / {max}
      </div>
    </div>
  )
}
