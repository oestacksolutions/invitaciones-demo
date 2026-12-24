// Divisor fino con una estrellita dorada al centro (SVG; los colores salen de base.css con variables de tema).
// Separa las secciones y, más angosto, va en la tapa.
export default function Filete({ clase = '' }) {
  return (
    <svg className={`oa-filete ${clase}`} viewBox="0 0 240 18" aria-hidden="true" focusable="false">
      <path className="oa-filete__linea" d="M4 9H106" />
      <path className="oa-filete__linea" d="M134 9H236" />
      <path className="oa-filete__estrella" d="M120 1.5L122.4 6.6L128 7.3L123.9 11.1L125 16.6L120 13.9L115 16.6L116.1 11.1L112 7.3L117.6 6.6Z" />
    </svg>
  )
}
