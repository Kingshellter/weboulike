export default function StatusChips({ block = 0, strength = 0, vulnerable = 0, weak = 0, freeNext = false }) {
  const pips = []
  if (block > 0) pips.push({ key: 'block', cls: 'pip-block', glyph: '🛡', value: block })
  if (strength > 0) pips.push({ key: 'str', cls: 'pip-str', glyph: '💪', value: strength })
  if (vulnerable > 0) pips.push({ key: 'vuln', cls: 'pip-vuln', glyph: '💥', value: vulnerable })
  if (weak > 0) pips.push({ key: 'weak', cls: 'pip-weak', glyph: '🥀', value: weak })
  if (freeNext) pips.push({ key: 'free', cls: 'pip-free', glyph: '🔮', value: 0 })

  return (
    <div className="statrow">
      {pips.map((p) => (
        <div key={p.key} className={['statpip', p.cls].join(' ')}>
          <span>{p.glyph}</span>
          {p.key !== 'free' && <b className="num">{p.value}</b>}
        </div>
      ))}
    </div>
  )
}
