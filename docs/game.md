# Card Battle Game — Claude Code Prompt

## Overview

Build a web-based card battle game inspired by Rise of the Slime using **React + Tailwind CSS**.

## Tech Stack

- **React** (hooks only, no class components)
- **Tailwind CSS** for all styling
- **Vite** as build tool
- `useReducer` for game state management
- No external game libraries

---

## Game Loop

```
Start → Battle → Win → Pick reward card → Next battle (harder enemy) → Repeat until death
```

---

## Core State Shape

```js
{
  player: { hp: 50, maxHp: 50, block: 0, energy: 3, maxEnergy: 3, deck: [], hand: [], discard: [] },
  enemy: { name, hp, maxHp, block: 0, intent: { type: 'attack'|'defend'|'buff', value } },
  phase: 'player_turn' | 'enemy_turn' | 'reward' | 'game_over' | 'victory',
  floor: 1
}
```

---

## Card Types

Each card costs 1 energy unless specified.

### Attack Cards
| Card | Effect | Cost |
|------|--------|------|
| Strike | Deal 6 damage | 1 |
| Bash | Deal 8 damage, apply 2 vulnerable | 1 |
| Cleave | Deal 4 damage, draw 1 card | 1 |
| Heavy Blow | Deal 14 damage | 2 |

### Defend Cards
| Card | Effect | Cost |
|------|--------|------|
| Defend | Gain 5 block | 1 |
| Iron Shell | Gain 8 block | 2 |
| Parry | Gain 3 block, draw 1 card | 1 |

### Buff Cards
| Card | Effect | Cost |
|------|--------|------|
| Flex | Gain 2 strength (attacks deal +2 this turn) | 1 |
| Energize | Gain 1 energy, draw 1 card | 1 |
| Brace | Gain 4 block, next card costs 0 | 1 |

---

## Status Effects

| Effect | Description |
|--------|-------------|
| Block | Absorbs damage, resets each turn |
| Vulnerable | Target takes 50% more damage, lasts N turns |
| Strength | Adds flat damage to all attacks |
| Weak | Deals 25% less damage, lasts N turns |

---

## Enemy Behavior

Each enemy has a predictable intent shown to the player before their turn.

| Enemy | Floor | HP | Pattern |
|-------|-------|----|---------|
| Slime | 1–2 | 20 | Alternates attack(6) → defend(5) |
| Goblin | 2–3 | 28 | Attacks(8) twice then buffs(+2 str) |
| Orc | 3–4 | 40 | attack(12) → attack(12) → big attack(20) |
| Dark Knight | 5 (boss) | 60 | Complex defend + attack combos |

---

## Combat Rules

- Player draws **5 cards** at start of turn
- Player has **3 energy** per turn
- Play cards by clicking them → click enemy or auto-apply
- **End Turn** button → enemy executes intent → new enemy turn begins
- Dead cards go to discard; reshuffle discard into deck when deck is empty
- Block resets at start of each turn
- Enemy intent updates each turn (show icon + value)

---

## Starting Deck (10 cards)

- 4× Strike
- 4× Defend
- 1× Bash
- 1× Flex

---

## Reward System

After winning a battle:
1. Show **3 random cards** from full card pool
2. Player picks **1** to add to deck
3. Proceed to next floor

---

## File Structure

```
src/
├── components/
│   ├── BattleScene.jsx      # Main battle layout
│   ├── Card.jsx             # Card component with hover/click
│   ├── PlayerStats.jsx      # HP, block, energy display
│   ├── EnemyStats.jsx       # Enemy HP, intent display
│   ├── Hand.jsx             # Player's hand of cards
│   └── RewardScreen.jsx     # Post-battle card selection
├── data/
│   ├── cards.js             # All card definitions
│   └── enemies.js           # Enemy definitions per floor
├── hooks/
│   └── useGameState.js      # useReducer with all game actions
└── App.jsx
```

---

## UI Requirements

- **Dark fantasy theme** (dark background, card border glow on hover)
- Player on **left**, enemy on **right**
- Hand of cards at **bottom**
- Enemy intent shown above enemy with icon (⚔️ attack, 🛡️ defend, ✨ buff)
- HP bars with color transition (green → yellow → red)
- Block shown as blue shield icon 🛡️
- Smooth **card play animation** (card flies to center then disappears)
- End Turn button **disabled** during enemy turn
- Game over screen with floor reached + restart button

---

## Important Implementation Notes

- All game logic inside `useReducer` actions (pure functions, no side effects in reducer)
- Enemy turn uses `setTimeout` chain for visual delay between actions
- Make it **fully playable** end-to-end