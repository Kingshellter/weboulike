import BattleScene from './components/BattleScene.jsx'
import { useGameState } from './hooks/useGameState.js'

export default function App() {
  const { state, playCard, endTurn, pickReward, nextBattle, restart } = useGameState()
  return (
    <BattleScene
      state={state}
      playCard={playCard}
      endTurn={endTurn}
      pickReward={pickReward}
      nextBattle={nextBattle}
      restart={restart}
    />
  )
}
