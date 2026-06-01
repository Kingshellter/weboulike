import { useState } from 'react'
import Card from './Card.jsx'

export default function RewardScreen({ rewardCards, floor, onPick, onSkip }) {
  const [picked, setPicked] = useState(null)

  const choose = (cardId) => {
    if (picked) return
    setPicked(cardId)
    setTimeout(() => onPick(cardId), 350)
  }

  return (
    <div className="fixed inset-0 bg-black/85 backdrop-blur-sm z-40 flex flex-col items-center justify-center gap-6">
      <h2 className="text-3xl font-bold text-yellow-300 drop-shadow">
        Floor {floor} cleared!
      </h2>
      <p className="text-white/80">Choose one card to add to your deck.</p>
      <div className="flex gap-6">
        {rewardCards.map((c) => (
          <button
            key={c.uid}
            onClick={() => choose(c.id)}
            className={[
              'transition-transform hover:scale-105',
              picked === c.id ? 'scale-110 ring-4 ring-yellow-300 rounded-xl' : '',
              picked && picked !== c.id ? 'opacity-40' : '',
            ].join(' ')}
            disabled={!!picked}
          >
            <Card card={c} draggable={false} playable glow={picked === c.id} />
          </button>
        ))}
      </div>
      <button
        onClick={onSkip}
        disabled={!!picked}
        className="mt-2 px-4 py-2 text-sm text-white/70 hover:text-white underline disabled:opacity-30"
      >
        Skip (no card)
      </button>
    </div>
  )
}
