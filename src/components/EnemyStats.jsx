import HpBar from './HpBar.jsx'
import StatusChips from './StatusChips.jsx'
import { enemyIntent } from '../data/enemies.js'

const INTENT_LABEL = {
  attack: (v) => `⚔️ ${v}`,
  defend: (v) => `🛡️ ${v}`,
  buff: (v) => `✨ +${v} STR`,
}
const INTENT_BG = {
  attack: 'bg-red-900/70 border-red-500/60',
  defend: 'bg-sky-900/70 border-sky-500/60',
  buff: 'bg-amber-900/70 border-amber-500/60',
}

export default function EnemyStats({ enemy, phase, dropActive, fx, onDrop, onDragOver, onDragLeave }) {
  const intent = enemyIntent(enemy)
  return (
    <div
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
      className={[
        'relative flex flex-col items-center gap-2 p-4 rounded-2xl transition-colors',
        dropActive
          ? 'bg-red-500/15 ring-2 ring-red-400 outline-dashed outline-2 outline-red-400/60'
          : 'bg-transparent',
      ].join(' ')}
    >
      {/* Intent badge */}
      <div className={['px-3 py-1 rounded-full border text-sm font-semibold', INTENT_BG[intent.type] || ''].join(' ')}>
        {INTENT_LABEL[intent.type]?.(intent.value) ?? `${intent.type} ${intent.value}`}
      </div>
      <div className={['text-7xl drop-shadow-lg', fx.hitEnemy ? 'hit-shake' : ''].join(' ')}>
        {enemy.emoji}
      </div>
      {fx.floatEnemy && (
        <div
          key={fx.floatEnemy.key}
          className="float-num absolute left-1/2 top-20 text-3xl font-bold text-yellow-300 drop-shadow"
        >
          -{fx.floatEnemy.value}
        </div>
      )}
      <div className="text-sm font-semibold uppercase tracking-widest text-red-200">
        {enemy.name}
      </div>
      <HpBar hp={enemy.hp} max={enemy.maxHp} />
      {enemy.block > 0 && (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-700/60 border border-sky-400/50 text-sm">
          🛡️ <b>{enemy.block}</b>
        </span>
      )}
      <StatusChips
        strength={enemy.strength}
        vulnerable={enemy.vulnerable}
        weak={enemy.weak}
      />
    </div>
  )
}
