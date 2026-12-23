// NumeroPapel: la edad como número de papel recortado. Reutilizable (tapa, portada, bienvenida); estilos en secciones/base.css (.ua-numero).
// - La cifra va en Fredoka enorme, con relleno rosa pastel, borde dorado y la sombra de papel en capas desplazadas.
// - Un corazoncito dorado a un costado, la corona (assets/corona.webp) apoyada arriba y la cinta (assets/cinta.webp) cruzándolo
//   abajo con "añito" / "añitos" (según la edad) en Dancing Script rosa frambuesa.
// El tamaño sale del contenedor: el ancho del componente es --ua-numero-ancho (por defecto 44cqw) y todo escala con él.
// Todavía no se usa en ninguna sección (la base solo lo deja creado).
const Corazon = () => (
  <svg className="ua-numero__corazon" viewBox="0 0 24 22" aria-hidden="true" focusable="false">
    <path d="M12 21C3 14.6 1.6 8.6 5.6 5.4C8.4 3.2 11 5 12 7C13 5 15.6 3.2 18.4 5.4C22.4 8.6 21 14.6 12 21Z" />
  </svg>
)

export default function NumeroPapel({ edad, tema, ancho, clase = '' }) {
  const { assets, textos } = tema
  const etiqueta = edad === 1 ? textos.anito : textos.anitos
  return (
    <span className={`ua-numero ${clase}`} style={ancho ? { '--ua-numero-ancho': ancho } : undefined} role="img" aria-label={`${edad} ${etiqueta}`}>
      {assets.corona && <img className="ua-numero__corona" src={assets.corona} alt="" decoding="async" aria-hidden="true" />}
      <span className="ua-numero__cifra" data-cifra={edad} aria-hidden="true">
        {edad}
      </span>
      <Corazon />
      <span className="ua-numero__cinta" aria-hidden="true">
        {assets.cinta && <img src={assets.cinta} alt="" decoding="async" />}
        <span className="ua-numero__anito">{etiqueta}</span>
      </span>
    </span>
  )
}
