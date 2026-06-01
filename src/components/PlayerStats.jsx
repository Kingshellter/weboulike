import HpBar from './HpBar.jsx'
import StatusChips from './StatusChips.jsx'

export default function PlayerStats({ player, fx }) {
  return (
    <div className="relative flex flex-col items-center gap-2">
      <div className={['text-7xl drop-shadow-lg', fx.hitPlayer ? 'hit-shake' : ''].join(' ')}>
        🧙
      </div>
      {fx.floatPlayer && (
        <div
          key={fx.floatPlayer.key}
          className="float-num absolute left-1/2 top-4 text-3xl font-bold text-red-400 drop-shadow"
        >
          -{fx.floatPlayer.value}
        </div>
      )}
      <div className="text-sm font-semibold uppercase tracking-widest text-purple-200">
        Hero
      </div>
      <HpBar hp={player.hp} max={player.maxHp} />
      <div className="flex items-center gap-3 mt-1 text-sm">
        {player.block > 0 && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sky-700/60 border border-sky-400/50">
            🛡️ <b>{player.block}</b>
          </span>
        )}
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-yellow-600/60 border border-yellow-300/50">
          ⚡ <b>{player.energy}</b>/{player.maxEnergy}
        </span>
      </div>
      <StatusChips
        strength={player.strength + player.tempStrength}
        vulnerable={player.vulnerable}
        weak={player.weak}
        freeNext={player.freeNext}
      />
    </div>
  )
}
