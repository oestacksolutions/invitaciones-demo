import { PERLAS } from '../composicion.js'
import { Recorte } from './Adorno.jsx'

// Escena de bordados de la portada y la tapa (decoración sin texto, aria-hidden): nubes en las esquinas, el globo arriba a la
// derecha, la calesita con el caballito montado abajo a la derecha, dos estrellas fugaces a los costados del centro y perlas sueltas.
// Posiciones y anchos en base.css (.nc-obj--*). El contenedor (.nc-portada o .nc-tapa) es el que mide en cqw.
const OBJETOS = [
  ['nubeCrema', 'nubeCremaSup'],
  ['nubeRosa', 'nubeRosaSup'],
  ['globo', 'globo'],
  ['nubeChica', 'nubeChica'],
  ['nubeCrema', 'nubeCremaInf'],
  ['estrellaFugaz', 'estrellaIzq'],
  ['estrellaFugaz', 'estrellaDer'],
]

export default function Escena({ assets }) {
  return (
    <span className="nc-escena" aria-hidden="true">
      {OBJETOS.map(([recorte, clase]) => (
        <span key={clase} className={`nc-obj nc-obj--${clase}`}>
          <Recorte recorte={recorte} assets={assets} />
        </span>
      ))}
      {PERLAS.map(({ recorte, x, y, ancho }, i) => (
        <span key={recorte} className="nc-obj nc-obj--perla" style={{ left: `${x}%`, top: `${y}%`, width: `${ancho}cqw`, '--nc-i': i }}>
          <Recorte recorte={recorte} assets={assets} />
        </span>
      ))}
      <span className="nc-obj nc-obj--calesita">
        <Recorte recorte="calesita" assets={assets} />
        <span className="nc-obj nc-obj--caballito">
          <Recorte recorte="caballito" assets={assets} />
        </span>
      </span>
    </span>
  )
}
