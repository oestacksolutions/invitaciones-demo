// Monograma: las iniciales del evento dentro de un arco vertical de línea fina dorada (SVG, sin imagen)
export default function Monograma({ iniciales, clase = '' }) {
  const [a, b] = iniciales
  return (
    <span className={`sp-monograma ${clase}`} aria-hidden="true">
      <svg viewBox="0 0 60 90" focusable="false">
        <rect x="5" y="4" width="50" height="82" rx="25" />
        <rect className="sp-monograma__interior" x="9" y="8" width="42" height="74" rx="21" />
      </svg>
      <span className="sp-monograma__letras">
        {a}
        <i />
        {b}
      </span>
    </span>
  )
}
