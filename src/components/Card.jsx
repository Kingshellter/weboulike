const TYPE_LABEL = { attack: 'ATTACK', skill: 'SKILL', power: 'POWER' }
const TYPE_GLYPH = { attack: '⚔', skill: '✦', power: '✸' }

const ART = {
  strike: '⚔️',
  bash: '🔨',
  cleave: '🌀',
  heavy_blow: '💥',
  defend: '🛡️',
  iron_shell: '🪨',
  parry: '🪞',
  flex: '💪',
  energize: '⚡',
  brace: '⚓',
}

export default function Card({
  card,
  disabled = false,
  playable = true,
  draggable = false,
  onDragStart,
  onDragEnd,
  onPointerDown,
  dragging = false,
  ghost = false,
}) {
  const t = card.type
  const notPlayable = disabled || !playable
  return (
    <div
      draggable={draggable && !disabled}
      onDragStart={(e) => {
        if (disabled) return
        e.dataTransfer.setData('text/plain', card.uid)
        e.dataTransfer.effectAllowed = 'move'
        onDragStart?.(card, e)
      }}
      onDragEnd={(e) => onDragEnd?.(card, e)}
      onPointerDown={(e) => onPointerDown?.(card, e)}
      className={[
        'card',
        `type-${t}`,
        notPlayable ? 'not-playable' : '',
        dragging ? 'is-dragging' : '',
        ghost ? 'is-ghost' : '',
      ].filter(Boolean).join(' ')}
    >
      <div className="card-sheen" />
      <div className="card-cost num">{card.cost}</div>
      <div className="card-typeglyph">{TYPE_GLYPH[t]}</div>
      <div className="card-name display">{card.name}</div>
      <div className="card-art">
        <span>{ART[card.id] ?? '✦'}</span>
      </div>
      <div className="card-desc">{card.desc}</div>
      <div className="card-type">{TYPE_LABEL[t] ?? t.toUpperCase()}</div>
    </div>
  )
}
