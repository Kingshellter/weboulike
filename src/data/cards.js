// Card definitions. Each card is a pure data object.
// type: 'attack' | 'skill' | 'power'
// effects keys: damage, block, draw, energy, vulnerable, tempStrength, freeNext

export const CARDS = {
  strike: {
    id: 'strike',
    name: 'Strike',
    cost: 1,
    type: 'attack',
    desc: 'Deal 6 damage.',
    effects: { damage: 6 },
  },
  bash: {
    id: 'bash',
    name: 'Bash',
    cost: 1,
    type: 'attack',
    desc: 'Deal 8 damage. Apply 2 Vulnerable.',
    effects: { damage: 8, vulnerable: 2 },
  },
  cleave: {
    id: 'cleave',
    name: 'Cleave',
    cost: 1,
    type: 'attack',
    desc: 'Deal 4 damage. Draw 1 card.',
    effects: { damage: 4, draw: 1 },
  },
  heavy_blow: {
    id: 'heavy_blow',
    name: 'Heavy Blow',
    cost: 2,
    type: 'attack',
    desc: 'Deal 14 damage.',
    effects: { damage: 14 },
  },
  defend: {
    id: 'defend',
    name: 'Defend',
    cost: 1,
    type: 'skill',
    desc: 'Gain 5 Block.',
    effects: { block: 5 },
  },
  iron_shell: {
    id: 'iron_shell',
    name: 'Iron Shell',
    cost: 2,
    type: 'skill',
    desc: 'Gain 8 Block.',
    effects: { block: 8 },
  },
  parry: {
    id: 'parry',
    name: 'Parry',
    cost: 1,
    type: 'skill',
    desc: 'Gain 3 Block. Draw 1 card.',
    effects: { block: 3, draw: 1 },
  },
  flex: {
    id: 'flex',
    name: 'Flex',
    cost: 1,
    type: 'power',
    desc: 'Gain 2 Strength this turn.',
    effects: { tempStrength: 2 },
  },
  energize: {
    id: 'energize',
    name: 'Energize',
    cost: 1,
    type: 'power',
    desc: 'Gain 1 Energy. Draw 1 card.',
    effects: { energy: 1, draw: 1 },
  },
  brace: {
    id: 'brace',
    name: 'Brace',
    cost: 1,
    type: 'skill',
    desc: 'Gain 4 Block. Next card costs 0.',
    effects: { block: 4, freeNext: true },
  },
}

export const STARTING_DECK = [
  'strike', 'strike', 'strike', 'strike',
  'defend', 'defend', 'defend', 'defend',
  'bash',
  'flex',
]

// Reward pool — every card available for selection after a win.
export const REWARD_POOL = Object.keys(CARDS)

// Helper: produce a fresh card instance with unique uid for hand/deck tracking.
let uidCounter = 0
export function makeCard(id) {
  const base = CARDS[id]
  if (!base) throw new Error(`Unknown card id: ${id}`)
  return { ...base, uid: `c${++uidCounter}` }
}

export function buildDeck(cardIds) {
  return cardIds.map((id) => makeCard(id))
}
