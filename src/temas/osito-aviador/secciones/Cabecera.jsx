// Nombre del cumpleañero (Caveat Brush), "1 añito" en Cormorant (mayúsculas espaciadas) y una flechita doble hacia abajo (SVG fino).
// Va debajo de la escena en la portada y en la tapa. La edad sale de evento.edad ("añito" si es 1, "añitos" si no).
export default function Cabecera({ evento, tema }) {
  const { textos } = tema
  return (
    <header className="oa-cabecera">
      <h1 className="oa-cabecera__nombre">{evento.nombres[0]}</h1>
      <p className="oa-cabecera__edad">
        {evento.edad} {evento.edad === 1 ? textos.anito : textos.anitos}
      </p>
      <svg className="oa-flecha" viewBox="0 0 40 28" aria-hidden="true" focusable="false">
        <path d="M6 4 L20 14 L34 4" />
        <path d="M6 14 L20 24 L34 14" />
      </svg>
    </header>
  )
}
