import Card from './Card.jsx'

export default function Hand({ hand, energy, freeNext, disabled, onDragStart, onDragEnd }) {
  return (
    <div className="flex justify-center items-end gap-3 pb-2 pt-6 min-h-[14rem]">
      {hand.length === 0 && (
        <div className="text-white/40 italic">No cards in hand</div>
      )}
      {hand.map((card, i) => {
        const cost = freeNext ? 0 : card.cost
        const playable = !disabled && energy >= cost
        const rot = (i - (hand.length - 1) / 2) * 4
        return (
          <div
            key={card.uid}
            style={{ transform: `rotate(${rot}deg)`, transformOrigin: 'bottom center' }}
            className="transition-transform hover:!rotate-0 hover:-translate-y-2"
          >
            <Card
              card={card}
              draggable
              disabled={disabled}
              playable={playable}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          </div>
        )
      })}
    </div>
  )
}
