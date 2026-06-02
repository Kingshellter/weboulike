export default function HpBar({ hp, max, enemy = false, big = false }) {
  const pct = Math.max(0, Math.min(100, (hp / max) * 100))
  return (
    <div className={['hpbar', big ? 'big' : ''].filter(Boolean).join(' ')}>
      <div
        className="hpbar-fill"
        style={{
          width: `${pct}%`,
          background: enemy ? 'var(--enemy-hp-fill)' : 'var(--hp-fill)',
        }}
      />
      <div className="hpbar-label num">
        {Math.max(0, Math.round(hp))} / {max}
      </div>
    </div>
  )
}
