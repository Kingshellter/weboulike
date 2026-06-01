// Enemy templates. pattern is an array of intents cycled per turn.
// intent.type: 'attack' | 'defend' | 'buff'
// buff intents apply strength to enemy (value = +strength).

export const ENEMIES = {
  slime: {
    id: 'slime',
    name: 'Slime',
    emoji: '🟢',
    hp: 20,
    pattern: [
      { type: 'attack', value: 6 },
      { type: 'defend', value: 5 },
    ],
  },
  goblin: {
    id: 'goblin',
    name: 'Goblin',
    emoji: '👺',
    hp: 28,
    pattern: [
      { type: 'attack', value: 8 },
      { type: 'attack', value: 8 },
      { type: 'buff', value: 2 },
    ],
  },
  orc: {
    id: 'orc',
    name: 'Orc',
    emoji: '👹',
    hp: 40,
    pattern: [
      { type: 'attack', value: 12 },
      { type: 'attack', value: 12 },
      { type: 'attack', value: 20 },
    ],
  },
  dark_knight: {
    id: 'dark_knight',
    name: 'Dark Knight',
    emoji: '🗡️',
    hp: 60,
    pattern: [
      { type: 'defend', value: 8 },
      { type: 'attack', value: 14 },
      { type: 'attack', value: 10 },
      { type: 'buff', value: 3 },
      { type: 'attack', value: 18 },
    ],
  },
}

// Floor → enemy id. Floor 5 is boss; run ends on victory.
export const FLOOR_MAP = {
  1: 'slime',
  2: 'goblin',
  3: 'orc',
  4: 'orc',
  5: 'dark_knight',
}

export const FINAL_FLOOR = 5

export function spawnEnemy(floor) {
  const id = FLOOR_MAP[floor] ?? 'slime'
  const tpl = ENEMIES[id]
  return {
    id: tpl.id,
    name: tpl.name,
    emoji: tpl.emoji,
    hp: tpl.hp,
    maxHp: tpl.hp,
    block: 0,
    strength: 0,
    vulnerable: 0,
    weak: 0,
    pattern: tpl.pattern,
    patternIndex: 0,
  }
}

export function enemyIntent(enemy) {
  return enemy.pattern[enemy.patternIndex % enemy.pattern.length]
}
