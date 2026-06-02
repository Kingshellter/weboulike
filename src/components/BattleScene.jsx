import { useState, useCallback } from 'react'
import PlayerStats from './PlayerStats.jsx'
import EnemyStats from './EnemyStats.jsx'
import Hand from './Hand.jsx'
import RewardScreen from './RewardScreen.jsx'

function EnergyOrb({ cur, max }) {
  return (
    <div className="energy">
      <div className="energy-orb">⚡</div>
      <span><b className="num">{cur}</b><i className="num">/{max}</i></span>
    </div>
  )
}

function TopBar({ floor, deck, discard, onAbandon }) {
  return (
    <div className="topbar">
      <div className="topbar-left">
        <button className="iconbtn" title="Abandon run" onClick={onAbandon}>✕</button>
        <span className="topbar-title display">Slime Dungeon</span>
        <span className="topbar-sep">·</span>
        <span className="topbar-floor">Floor {floor}</span>
      </div>
      <div className="topbar-right">
        <span className="pile"><i>Draw</i><b>{deck}</b></span>
        <span className="pile"><i>Discard</i><b>{discard}</b></span>
      </div>
    </div>
  )
}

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
  const handleSkipReward = useCallback(() => nextBattle(), [nextBattle])

  const isPlayerTurn = phase === 'player_turn'
  const recentLog = log.slice(-2)

  return (
    <div className={['stage', fx.hitPlayer || fx.hitEnemy ? 'shake' : ''].filter(Boolean).join(' ')}>
      <TopBar
        floor={floor}
        deck={player.deck.length}
        discard={player.discard.length}
        onAbandon={restart}
      />

      <div className="arena">
        <PlayerStats player={player} fx={fx} />
        <div className="arena-vs display">VS</div>
        <EnemyStats
          enemy={enemy}
          phase={phase}
          dropActive={dropActive}
          fx={fx}
          onDrop={onDropOnEnemy}
          onDragOver={() => setDropActive(true)}
          onDragLeave={() => setDropActive(false)}
        />
      </div>

      <div className="log">
        {recentLog.map((line, i) => (
          <div
            key={log.length - recentLog.length + i}
            className={['log-line', i === recentLog.length - 1 ? 'recent' : ''].filter(Boolean).join(' ')}
          >
            {line}
          </div>
        ))}
      </div>

      <div className="dock">
        <div className="bottom-left">
          <EnergyOrb cur={player.energy} max={player.maxEnergy} />
        </div>
        <Hand
          hand={player.hand}
          energy={player.energy}
          freeNext={player.freeNext}
          disabled={!isPlayerTurn}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
        />
        <div className="endturn-wrap">
          <button className="endturn display" onClick={endTurn} disabled={!isPlayerTurn}>
            End Turn
            <small>{!isPlayerTurn ? 'Foe acts…' : 'Draw a fresh hand'}</small>
          </button>
        </div>
      </div>

      {phase === 'reward' && (
        <RewardScreen
          rewardCards={rewardCards}
          floor={floor}
          onPick={handlePickReward}
          onSkip={handleSkipReward}
        />
      )}
      {phase === 'game_over' && <GameOverScreen floor={floor} onRestart={restart} />}
      {phase === 'victory' && <VictoryScreen floor={floor} onRestart={restart} />}
    </div>
  )
}

function GameOverScreen({ floor, onRestart }) {
  return (
    <div className="overlay">
      <div className="overlay-card">
        <div className="overlay-emoji">💀</div>
        <div className="overlay-title display">You have fallen.</div>
        <div className="overlay-sub">Your tale ends on floor {floor}.</div>
        <button className="restart-btn display" onClick={onRestart}>Try again</button>
      </div>
    </div>
  )
}

function VictoryScreen({ floor, onRestart }) {
  return (
    <div className="overlay">
      <div className="overlay-card">
        <div className="overlay-emoji">👑</div>
        <div className="overlay-title display">The Dark Knight falls.</div>
        <div className="overlay-sub">You cleared all {floor} floors of the dungeon.</div>
        <button className="restart-btn display" onClick={onRestart}>New Run</button>
      </div>
    </div>
  )
}
