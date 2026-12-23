// Filete fino con un corazoncito dorado al centro (SVG; los colores salen de base.css con variables de tema).
// Separa las secciones y, más angosto, va en la portada entre la invitación y el nombre.
export default function Filete({ clase = '' }) {
  return (
    <svg className={`nc-filete ${clase}`} viewBox="0 0 240 18" aria-hidden="true" focusable="false">
      <path className="nc-filete__linea" d="M4 9H102M138 9H236" />
      <circle className="nc-filete__punto" cx="110" cy="9" r="1.3" />
      <circle className="nc-filete__punto" cx="130" cy="9" r="1.3" />
      <path className="nc-filete__corazon" d="M120 14.5C111 8.6 113 3 116.4 3.4C118.4 3.6 119.6 5.2 120 6C120.4 5.2 121.6 3.6 123.6 3.4C127 3 129 8.6 120 14.5Z" />
    </svg>
  )
}
