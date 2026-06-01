import { useState, useCallback } from 'react'
import PlayerStats from './PlayerStats.jsx'
import EnemyStats from './EnemyStats.jsx'
import Hand from './Hand.jsx'
import RewardScreen from './RewardScreen.jsx'

export default function BattleScene({ state, playCard, endTurn, pickReward, nextBattle, restart }) {
  const { player, enemy, phase, floor, log, fx, rewardCards } = state
  const [dropActive, setDropActive] = useState(false)

  const onDragStart = useCallback(() => setDropActive(false), [])
  const onDragEnd = useCallback(() => setDropActive(false), [])

  const onDropOnEnemy = useCallback(
    (uid) => {
      setDropActive(false)
      playCard(uid)
    },
    [playCard],
  )

  const handlePickReward = useCallback(
    (cardId) => {
      pickReward(cardId)
      nextBattle()
    },
    [pickReward, nextBattle],
  )

  const handleSkipReward = useCallback(() => {
    nextBattle()
  }, [nextBattle])

  const isPlayerTurn = phase === 'player_turn'

  return (
    <div className="min-h-screen w-full flex flex-col bg-gradient-to-b from-[#0d0820] via-[#15082a] to-[#080414] text-white relative overflow-hidden">
      {/* dungeon ambience */}
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[radial-gradient(ellipse_at_top,#3b1e6a,transparent_60%)]" />

      {/* top HUD */}
      <header className="relative z-10 flex items-center justify-between px-6 py-3 border-b border-purple-700/40 bg-black/40">
        <div className="font-bold tracking-widest text-purple-200">
          ⚔️ DUNGEON RUN · Floor {floor}
        </div>
        <div className="text-sm text-white/70">
          Deck {player.deck.length} · Discard {player.discard.length}
        </div>
      </header>

      {/* arena */}
      <main className="relative flex-1 flex items-center justify-between px-8 sm:px-20 gap-8">
        <PlayerStats player={player} fx={fx} />
        <div className="flex-1 flex flex-col items-center gap-2 text-purple-300/60 text-xs uppercase tracking-[0.4em]">
          <span>vs</span>
        </div>
        <EnemyStats
          enemy={enemy}
          phase={phase}
          dropActive={dropActive}
          fx={fx}
          onDrop={onDropOnEnemy}
          onDragOver={() => setDropActive(true)}
          onDragLeave={() => setDropActive(false)}
        />
      </main>

      {/* log */}
      <div className="relative z-10 mx-auto w-full max-w-xl px-4 mb-2">
        <div className="h-14 overflow-hidden text-center text-white/70 text-sm flex flex-col-reverse">
          {log.slice(-3).reverse().map((line, i) => (
            <div key={log.length - i} className={i === 0 ? 'text-white' : 'opacity-50'}>
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* hand + end turn */}
      <footer className="relative z-10 border-t border-purple-700/40 bg-black/50 px-4">
        <div className="flex items-end gap-4">
          <div className="flex-1">
            <Hand
              hand={player.hand}
              energy={player.energy}
              freeNext={player.freeNext}
              disabled={!isPlayerTurn}
              onDragStart={onDragStart}
              onDragEnd={onDragEnd}
            />
          </div>
          <div className="pb-4">
            <button
              onClick={endTurn}
              disabled={!isPlayerTurn}
              className={[
                'px-6 py-4 rounded-xl font-bold tracking-widest border-2 transition-all',
                isPlayerTurn
                  ? 'bg-red-700 hover:bg-red-600 border-red-300 shadow-lg shadow-red-700/50'
                  : 'bg-gray-800 border-gray-600 opacity-50 cursor-not-allowed',
              ].join(' ')}
            >
              END TURN
            </button>
            {!isPlayerTurn && phase === 'enemy_turn' && (
              <div className="text-xs text-center text-red-300 mt-1 animate-pulse">
                Enemy turn...
              </div>
            )}
          </div>
        </div>
      </footer>

      {/* overlays */}
      {phase === 'reward' && (
        <RewardScreen
          rewardCards={rewardCards}
          floor={floor}
          onPick={handlePickReward}
          onSkip={handleSkipReward}
        />
      )}
      {phase === 'game_over' && (
        <GameOverScreen floor={floor} onRestart={restart} />
      )}
      {phase === 'victory' && (
        <VictoryScreen floor={floor} onRestart={restart} />
      )}
    </div>
  )
}

function GameOverScreen({ floor, onRestart }) {
  return (
    <div className="fixed inset-0 bg-black/90 z-40 flex flex-col items-center justify-center gap-6">
      <div className="text-6xl">💀</div>
      <h2 className="text-4xl font-bold text-red-400">You have fallen.</h2>
      <p className="text-white/70">Reached floor {floor}.</p>
      <button
        onClick={onRestart}
        className="px-6 py-3 rounded-xl bg-red-700 hover:bg-red-600 font-bold tracking-widest border-2 border-red-300"
      >
        TRY AGAIN
      </button>
    </div>
  )
}

function VictoryScreen({ floor, onRestart }) {
  return (
    <div className="fixed inset-0 bg-black/90 z-40 flex flex-col items-center justify-center gap-6">
      <div className="text-6xl">👑</div>
      <h2 className="text-4xl font-bold text-yellow-300">The Dark Knight falls!</h2>
      <p className="text-white/80">You cleared all {floor} floors.</p>
      <button
        onClick={onRestart}
        className="px-6 py-3 rounded-xl bg-yellow-600 hover:bg-yellow-500 font-bold tracking-widest border-2 border-yellow-200"
      >
        NEW RUN
      </button>
    </div>
  )
}
