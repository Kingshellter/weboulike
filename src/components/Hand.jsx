import { useState } from 'react'
import Card from './Card.jsx'

function handTransform(n, i, vw, lifted) {
  const center = (n - 1) / 2
  const off = i - center
  const cardW = 168
  const avail = Math.max(420, vw - 360)
  const spacing = Math.min(cardW * 0.94, n > 1 ? avail / n : 0)
  const baseShift = -40
  const x = baseShift + off * spacing
  const rot = off * (n > 5 ? 3.6 : 5)
  const arc = Math.pow(Math.abs(off), 1.25) * 9
  if (lifted) return `translateX(calc(-50% + ${x}px)) translateY(-48px) scale(1.12) rotate(0deg)`
  return `translateX(calc(-50% + ${x}px)) translateY(${arc}px) rotate(${rot}deg)`
}

export default function Hand({ hand, energy, freeNext, disabled, onDragStart, onDragEnd }) {
  const [hovered, setHovered] = useState(null)
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280

  if (hand.length === 0) {
    return (
      <div className="hand">
        <div style={{
          position: 'absolute', left: '50%', bottom: 80, transform: 'translateX(-50%)',
          color: 'var(--text-dim)', fontStyle: 'italic', fontSize: 15,
        }}>
          No cards in hand.
        </div>
      </div>
    )
  }

  return (
    <div className="hand">
      {hand.map((card, i) => {
        const cost = freeNext ? 0 : card.cost
        const playable = !disabled && energy >= cost
        const lifted = hovered === card.uid
        return (
          <div
            key={card.uid}
            className={['hand-card', lifted ? 'lifted' : ''].filter(Boolean).join(' ')}
            style={{
              transform: handTransform(hand.length, i, vw, lifted),
              zIndex: 10 + i,
            }}
            onPointerEnter={() => !disabled && setHovered(card.uid)}
            onPointerLeave={() => setHovered((h) => (h === card.uid ? null : h))}
          >
            <Card
              card={card}
              draggable
              disabled={disabled}
              playable={playable}
              onDragStart={(c, e) => {
                setHovered(null)
                onDragStart?.(c, e)
              }}
              onDragEnd={(c, e) => onDragEnd?.(c, e)}
            />
          </div>
        )
      })}
    </div>
  )
}
