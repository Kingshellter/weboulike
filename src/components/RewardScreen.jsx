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
    <div className="overlay">
      <div className="overlay-card">
        <div className="overlay-emoji">📜</div>
        <div className="overlay-title display">Floor {floor} cleared</div>
        <div className="overlay-sub">Choose a card to inscribe in your tome.</div>
        <div className="reward-row">
          {rewardCards.map((c) => {
            const isPicked = picked === c.id
            const dim = picked && !isPicked
            return (
              <button
                key={c.uid}
                onClick={() => choose(c.id)}
                disabled={!!picked}
                className={[
                  'reward-pick',
                  isPicked ? 'picked' : '',
                  dim ? 'dim' : '',
                ].filter(Boolean).join(' ')}
              >
                <Card card={c} draggable={false} playable />
              </button>
            )
          })}
        </div>
        <button className="skip-btn" onClick={onSkip} disabled={!!picked}>
          Skip — take no card
        </button>
      </div>
    </div>
  )
}
