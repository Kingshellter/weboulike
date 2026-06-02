import HpBar from './HpBar.jsx'
import StatusChips from './StatusChips.jsx'
import { enemyIntent } from '../data/enemies.js'

function IntentBadge({ intent }) {
  if (!intent) return null
  if (intent.type === 'attack') {
    return (
      <div className="intent num">
        <span>⚔</span>
        {intent.value}
      </div>
    )
  }
  if (intent.type === 'buff') {
    return (
      <div className="intent intent-buff num">
        <span>✦</span>+{intent.value}
      </div>
    )
  }
  return (
    <div className="intent intent-defend num">
      <span>🛡</span>
      {intent.value}
    </div>
  )
}

export default function EnemyStats({
  enemy,
  phase,
  dropActive,
  fx,
  onDrop,
  onDragOver,
  onDragLeave,
  refEl,
  dead,
}) {
  const intent = enemyIntent(enemy)
  return (
    <div
      ref={refEl}
      onDragOver={(e) => {
        if (phase !== 'player_turn') return
        e.preventDefault()
        e.dataTransfer.dropEffect = 'move'
        onDragOver?.()
      }}
      onDragLeave={onDragLeave}
      onDrop={(e) => {
        if (phase !== 'player_turn') return
        e.preventDefault()
        const uid = e.dataTransfer.getData('text/plain')
        if (uid) onDrop?.(uid)
      }}
      className={['combatant', 'enemy', dead ? 'dead' : ''].filter(Boolean).join(' ')}
      style={
        dropActive
          ? {
              outline: '4px dashed var(--accent-deep)',
              outlineOffset: 14,
              borderRadius: 'var(--ring-radius)',
              boxShadow: '0 0 0 6px color-mix(in srgb, var(--accent) 25%, transparent)',
            }
          : undefined
      }
    >
      <IntentBadge intent={intent} />
      <div className={['avatar', fx.hitEnemy ? 'hit' : ''].filter(Boolean).join(' ')}>
        <div className="avatar-shadow" />
        <span className="avatar-emoji">{enemy.emoji}</span>
      </div>
      {fx.floatEnemy && (
        <div
          key={fx.floatEnemy.key}
          className="float float-dmg"
          style={{ left: '50%', top: 50, position: 'absolute' }}
        >
          -{fx.floatEnemy.value}
        </div>
      )}
      <div className="combatant-name display">{enemy.name}</div>
      <HpBar hp={enemy.hp} max={enemy.maxHp} enemy />
      <StatusChips
        block={enemy.block}
        strength={enemy.strength}
        vulnerable={enemy.vulnerable}
        weak={enemy.weak}
      />
    </div>
  )
}
