import { useMemo } from 'react'

const MOTE_COUNT = 14

export default function MainMenu({ onPlay }) {
  const motes = useMemo(
    () =>
      Array.from({ length: MOTE_COUNT }, () => {
        const dur = 9 + Math.random() * 10
        const size = 3 + Math.random() * 4
        return {
          left: `${Math.random() * 100}vw`,
          animationDuration: `${dur}s`,
          animationDelay: `${-Math.random() * dur}s`,
          width: `${size}px`,
          height: `${size}px`,
          opacity: 0.3 + Math.random() * 0.4,
        }
      }),
    [],
  )

  return (
    <div className="menu-root">
      <div className="motes">
        {motes.map((style, i) => (
          <div key={i} className="mote" style={style} />
        ))}
      </div>

      <main className="scene">
        <span className="corner tl">❧</span>
        <span className="corner tr">❧</span>
        <span className="corner bl">❧</span>
        <span className="corner br">❧</span>

        <div className="titlewrap">
          <div className="kicker">A Slime Dungeon Card Run</div>
          <h1 className="title">
            <span className="ro">Web</span> Roguelike
          </h1>
          <div className="subtitle">Draw your hand. Brave the dungeon. Slay the goo.</div>
        </div>

        <div className="menu-stage">
          <div className="char hero">
            <span className="glyph">🧙</span>
            <span className="char-shadow" />
            <span className="char-label">Hero</span>
          </div>
          <span className="versus">VS</span>
          <div className="char foe">
            <span className="glyph">🟢</span>
            <span className="char-shadow" />
            <span className="char-label">Slime</span>
          </div>
        </div>

        <div className="actions">
          <button className="play" onClick={onPlay}>
            <span className="arrow">▶</span> Play
          </button>
          <div className="footnote">Floor 1 · One foe stands in your way</div>
        </div>
      </main>
    </div>
  )
}
