import { useReducer, useEffect, useCallback } from 'react'
import { CARDS, STARTING_DECK, REWARD_POOL, buildDeck, makeCard } from '../data/cards.js'
import { spawnEnemy, enemyIntent, FINAL_FLOOR } from '../data/enemies.js'

const PLAYER_MAX_HP = 50
const PLAYER_MAX_ENERGY = 3
const HAND_SIZE = 5
const REWARD_CHOICES = 3

// ---------- pure helpers ----------

function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function freshPlayer(deckIds = STARTING_DECK, hp = PLAYER_MAX_HP) {
  return {
    hp,
    maxHp: PLAYER_MAX_HP,
    block: 0,
    energy: PLAYER_MAX_ENERGY,
    maxEnergy: PLAYER_MAX_ENERGY,
    strength: 0,
    tempStrength: 0,
    vulnerable: 0,
    weak: 0,
    freeNext: false,
    deckIds, // master list of card ids (persists between battles)
    deck: [],
    hand: [],
    discard: [],
  }
}

// Draw N cards. Reshuffles discard into deck when needed.
function drawCards(p, n) {
  let deck = p.deck.slice()
  let discard = p.discard.slice()
  const hand = p.hand.slice()
  for (let i = 0; i < n; i++) {
    if (deck.length === 0) {
      if (discard.length === 0) break
      deck = shuffle(discard)
      discard = []
    }
    hand.push(deck.shift())
  }
  return { ...p, deck, discard, hand }
}

function startBattlePlayer(p) {
  // Build a fresh shuffled deck for the battle from master deckIds.
  const newDeck = shuffle(buildDeck(p.deckIds))
  let next = {
    ...p,
    block: 0,
    energy: p.maxEnergy,
    strength: 0,
    tempStrength: 0,
    vulnerable: 0,
    weak: 0,
    freeNext: false,
    deck: newDeck,
    hand: [],
    discard: [],
  }
  next = drawCards(next, HAND_SIZE)
  return next
}

function dmgWithMods(base, attacker, defender) {
  let d = base + (attacker.strength || 0) + (attacker.tempStrength || 0)
  if (attacker.weak > 0) d = Math.floor(d * 0.75)
  if (defender.vulnerable > 0) d = Math.floor(d * 1.5)
  return Math.max(0, d)
}

function applyDamage(target, amount) {
  let block = target.block
  let dmgLeft = amount
  if (block > 0) {
    const absorbed = Math.min(block, dmgLeft)
    block -= absorbed
    dmgLeft -= absorbed
  }
  return { ...target, block, hp: Math.max(0, target.hp - dmgLeft) }
}

// ---------- initial state ----------

function initState() {
  return {
    phase: 'start', // start | player_turn | enemy_turn | reward | victory | game_over
    floor: 1,
    player: freshPlayer(),
    enemy: spawnEnemy(1),
    rewardCards: [],
    log: ['A foul stench fills the dungeon...'],
    fx: { hitPlayer: 0, hitEnemy: 0, floatPlayer: null, floatEnemy: null },
  }
}

// ---------- reducer ----------

function reducer(state, action) {
  switch (action.type) {
    case 'START_GAME': {
      const fresh = initState()
      const player = startBattlePlayer(fresh.player)
      return { ...fresh, phase: 'player_turn', player }
    }

    case 'PLAY_CARD': {
      if (state.phase !== 'player_turn') return state
      const { uid } = action
      const card = state.player.hand.find((c) => c.uid === uid)
      if (!card) return state
      const cost = state.player.freeNext ? 0 : card.cost
      if (state.player.energy < cost) return state

      let player = {
        ...state.player,
        energy: state.player.energy - cost,
        freeNext: false,
        hand: state.player.hand.filter((c) => c.uid !== uid),
        discard: [...state.player.discard, card],
      }
      let enemy = state.enemy
      const log = state.log.slice()
      const fx = { ...state.fx }
      const eff = card.effects

      // Apply player block first (skill).
      if (eff.block) {
        player = { ...player, block: player.block + eff.block }
      }
      if (eff.tempStrength) {
        player = { ...player, tempStrength: player.tempStrength + eff.tempStrength }
      }
      if (eff.energy) {
        player = { ...player, energy: player.energy + eff.energy }
      }
      if (eff.freeNext) {
        player = { ...player, freeNext: true }
      }

      // Attack effect
      if (eff.damage) {
        const dmg = dmgWithMods(eff.damage, player, enemy)
        enemy = applyDamage(enemy, dmg)
        log.push(`You strike ${enemy.name} for ${dmg}.`)
        fx.hitEnemy = (fx.hitEnemy || 0) + 1
        fx.floatEnemy = { value: dmg, kind: 'dmg', key: Date.now() + Math.random() }
      }
      // Vulnerable applied AFTER damage so this strike isn't boosted retroactively.
      if (eff.vulnerable) {
        enemy = { ...enemy, vulnerable: (enemy.vulnerable || 0) + eff.vulnerable }
        log.push(`${enemy.name} is now Vulnerable (${enemy.vulnerable}).`)
      }

      // Draw effect
      if (eff.draw) {
        const drawn = drawCards({ ...player }, eff.draw)
        player = drawn
      }

      // Check victory
      if (enemy.hp <= 0) {
        return advanceAfterEnemyDeath({ ...state, player, enemy, log, fx })
      }

      return { ...state, player, enemy, log, fx }
    }

    case 'END_TURN': {
      if (state.phase !== 'player_turn') return state
      // Discard hand, decay player temp statuses applied at end of turn.
      const player = {
        ...state.player,
        discard: [...state.player.discard, ...state.player.hand],
        hand: [],
        tempStrength: 0,
        // player end-of-turn: tick player's own debuffs
        vulnerable: Math.max(0, state.player.vulnerable - 1),
        weak: Math.max(0, state.player.weak - 1),
      }
      return { ...state, phase: 'enemy_turn', player }
    }

    case 'ENEMY_ACT': {
      if (state.phase !== 'enemy_turn') return state
      const intent = enemyIntent(state.enemy)
      let enemy = { ...state.enemy }
      let player = { ...state.player }
      const log = state.log.slice()
      const fx = { ...state.fx }

      if (intent.type === 'attack') {
        const dmg = dmgWithMods(intent.value, enemy, player)
        player = applyDamage(player, dmg)
        log.push(`${enemy.name} attacks for ${dmg}.`)
        fx.hitPlayer = (fx.hitPlayer || 0) + 1
        fx.floatPlayer = { value: dmg, kind: 'dmg', key: Date.now() + Math.random() }
      } else if (intent.type === 'defend') {
        enemy = { ...enemy, block: enemy.block + intent.value }
        log.push(`${enemy.name} braces (${intent.value} block).`)
      } else if (intent.type === 'buff') {
        enemy = { ...enemy, strength: enemy.strength + intent.value }
        log.push(`${enemy.name} gains ${intent.value} Strength.`)
      }

      // Advance intent
      enemy = { ...enemy, patternIndex: enemy.patternIndex + 1 }

      // Decay enemy debuffs at end of its turn
      enemy = {
        ...enemy,
        vulnerable: Math.max(0, enemy.vulnerable - 1),
        weak: Math.max(0, enemy.weak - 1),
      }

      if (player.hp <= 0) {
        return { ...state, player, enemy, log, fx, phase: 'game_over' }
      }
      return { ...state, player, enemy, log, fx }
    }

    case 'START_PLAYER_TURN': {
      if (state.phase !== 'enemy_turn') return state
      // Reset block, refill energy, draw new hand.
      let player = {
        ...state.player,
        block: 0,
        energy: state.player.maxEnergy,
      }
      player = drawCards(player, HAND_SIZE)
      const enemy = { ...state.enemy, block: 0 }
      return { ...state, phase: 'player_turn', player, enemy }
    }

    case 'PICK_REWARD': {
      if (state.phase !== 'reward') return state
      const { cardId } = action
      const player = {
        ...state.player,
        deckIds: [...state.player.deckIds, cardId],
      }
      return { ...state, player, rewardCards: [] }
    }

    case 'NEXT_BATTLE': {
      if (state.phase !== 'reward') return state
      const nextFloor = state.floor + 1
      if (nextFloor > FINAL_FLOOR) {
        return { ...state, phase: 'victory' }
      }
      const enemy = spawnEnemy(nextFloor)
      const player = startBattlePlayer(state.player)
      return {
        ...state,
        floor: nextFloor,
        enemy,
        player,
        phase: 'player_turn',
        log: [...state.log, `Floor ${nextFloor}: ${enemy.name} appears!`],
      }
    }

    case 'RESTART':
      return { ...initState(), phase: 'player_turn', player: startBattlePlayer(freshPlayer()) }

    case 'CLEAR_FX':
      return { ...state, fx: { hitPlayer: 0, hitEnemy: 0, floatPlayer: null, floatEnemy: null } }

    default:
      return state
  }
}

function advanceAfterEnemyDeath(state) {
  const log = [...state.log, `${state.enemy.name} is slain!`]
  if (state.floor >= FINAL_FLOOR) {
    return { ...state, log, phase: 'victory' }
  }
  // Generate 3 unique random reward cards from pool
  const pool = REWARD_POOL.slice()
  const picks = []
  while (picks.length < REWARD_CHOICES && pool.length) {
    const idx = Math.floor(Math.random() * pool.length)
    picks.push(pool.splice(idx, 1)[0])
  }
  return {
    ...state,
    log,
    phase: 'reward',
    rewardCards: picks.map((id) => makeCard(id)),
  }
}

// ---------- hook ----------

export function useGameState() {
  const [state, dispatch] = useReducer(reducer, undefined, initState)

  // Auto-start initial battle on mount
  useEffect(() => {
    if (state.phase === 'start') dispatch({ type: 'START_GAME' })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Enemy turn chain: act → pause → start player turn
  useEffect(() => {
    if (state.phase !== 'enemy_turn') return
    const t1 = setTimeout(() => dispatch({ type: 'ENEMY_ACT' }), 600)
    const t2 = setTimeout(() => dispatch({ type: 'START_PLAYER_TURN' }), 1500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [state.phase])

  // Clear damage flash markers after they render
  useEffect(() => {
    if (!state.fx.floatPlayer && !state.fx.floatEnemy) return
    const t = setTimeout(() => dispatch({ type: 'CLEAR_FX' }), 900)
    return () => clearTimeout(t)
  }, [state.fx.floatPlayer, state.fx.floatEnemy])

  const playCard = useCallback((uid) => dispatch({ type: 'PLAY_CARD', uid }), [])
  const endTurn = useCallback(() => dispatch({ type: 'END_TURN' }), [])
  const pickReward = useCallback((cardId) => dispatch({ type: 'PICK_REWARD', cardId }), [])
  const nextBattle = useCallback(() => dispatch({ type: 'NEXT_BATTLE' }), [])
  const restart = useCallback(() => dispatch({ type: 'RESTART' }), [])

  return { state, playCard, endTurn, pickReward, nextBattle, restart }
}

export { CARDS, PLAYER_MAX_HP, HAND_SIZE }
