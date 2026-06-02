import HpBar from './HpBar.jsx'
import StatusChips from './StatusChips.jsx'

export default function PlayerStats({ player, fx, refEl }) {
  return (
    <div className="combatant hero" ref={refEl}>
      <div className={['avatar', fx.hitPlayer ? 'hit' : ''].filter(Boolean).join(' ')}>
        <div className="avatar-shadow" />
        <span className="avatar-emoji">🧙</span>
      </div>
      {fx.floatPlayer && (
        <div
          key={fx.floatPlayer.key}
          className="float float-dmg"
          style={{ left: '50%', top: 50, position: 'absolute' }}
        >
          -{fx.floatPlayer.value}
        </div>
      )}
      <div className="combatant-name display">Hero</div>
      <HpBar hp={player.hp} max={player.maxHp} big />
      <StatusChips
        block={player.block}
        strength={(player.strength || 0) + (player.tempStrength || 0)}
        vulnerable={player.vulnerable}
        weak={player.weak}
        freeNext={player.freeNext}
      />
    </div>
  )
}
