import { useState } from 'react'

const TYPE_STYLES = {
  attack: 'from-red-900/80 to-red-700/80 border-red-500/60 shadow-red-700/40',
  skill: 'from-sky-900/80 to-sky-700/80 border-sky-500/60 shadow-sky-700/40',
  power: 'from-amber-900/80 to-amber-700/80 border-amber-500/60 shadow-amber-700/40',
}

const TYPE_ICON = { attack: '⚔️', skill: '🛡️', power: '✨' }

export default function Card({
  card,
  disabled = false,
  playable = true,
  draggable = false,
  onDragStart,
  onDragEnd,
  onClick,
  compact = false,
  glow = false,
}) {
  const [hover, setHover] = useState(false)
  const style = TYPE_STYLES[card.type] || TYPE_STYLES.skill
  const baseSize = compact ? 'w-32 h-44' : 'w-36 h-52'

  return (
    <div
      draggable={draggable && !disabled}
      onDragStart={(e) => {
        if (disabled) return
        e.dataTransfer.setData('text/plain', card.uid)
        e.dataTransfer.effectAllowed = 'move'
        onDragStart?.(card)
      }}
      onDragEnd={() => onDragEnd?.(card)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => !disabled && onClick?.(card)}
      className={[
        baseSize,
        'relative rounded-xl border-2 bg-gradient-to-br',
        'flex flex-col items-stretch p-2 select-none',
        'transition-transform duration-150',
        style,
        disabled || !playable
          ? 'opacity-60 cursor-not-allowed grayscale-[40%]'
          : 'cursor-grab',
        !disabled && playable && hover ? '-translate-y-3 shadow-lg' : 'shadow',
        glow ? 'ring-2 ring-purple-400/80 animate-pulse' : '',
      ].join(' ')}
    >
      {/* cost */}
      <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-yellow-400 text-black font-bold flex items-center justify-center text-sm shadow border-2 border-yellow-200">
        {card.cost}
      </div>
      {/* type icon */}
      <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-black/60 border border-white/30 flex items-center justify-center text-sm">
        {TYPE_ICON[card.type]}
      </div>

      <div className="mt-3 text-center font-semibold text-sm tracking-wide text-white drop-shadow">
        {card.name}
      </div>

      <div className="flex-1 mt-2 mx-1 rounded-md bg-black/40 border border-white/10 p-1.5 text-[11px] leading-tight text-white/90 flex items-center justify-center text-center">
        {card.desc}
      </div>

      <div className="text-center mt-1 text-[10px] uppercase tracking-widest text-white/60">
        {card.type}
      </div>
    </div>
  )
}
