import { ALTO_ESCENA, SUELTOS, TAPA } from '../composicion.js'
import NumeroPapel from '../NumeroPapel.jsx'
import { Recorte } from './Adorno.jsx'

// Escena de papel recortado de la portada y la tapa (decoración, aria-hidden salvo el número): el arcoíris detrás, el unicornio a la
// izquierda abrazando el número de la edad, nubes abajo, los globos arriba a la derecha, flores a los costados y estrellas y corazones
// sueltos. Posiciones y anchos en composicion.js (TAPA y SUELTOS), en % de la caja de la escena; capas en base.css.
const RECORTES = ['arcoiris', 'nubeGrande', 'nubeChica', 'floresIzq', 'floresDer', 'unicornio', 'globos']

export default function Escena({ evento, tema, children }) {
  const { assets } = tema
  const num = TAPA.numero
  return (
    <div className="ua-escena" style={{ '--ua-alto-n': ALTO_ESCENA }}>
      {RECORTES.map((r) => {
        const { x, y, ancho, z } = TAPA[r]
        return (
          <span key={r} className={`ua-obj ua-obj--${r}`} aria-hidden="true" style={{ left: `${x}%`, top: `${(y / ALTO_ESCENA) * 100}%`, width: `${ancho}%`, zIndex: z }}>
            <Recorte recorte={r} assets={assets} />
          </span>
        )
      })}
      {SUELTOS.map(({ tipo, n, x, y, ancho }, i) => {
        const recorte = `${tipo}${n}`
        return assets[recorte] ? (
          <span key={recorte} className="ua-obj ua-obj--suelto" data-tipo={tipo} aria-hidden="true" style={{ left: `${x}%`, top: `${(y / ALTO_ESCENA) * 100}%`, width: `${ancho}%`, zIndex: 6, '--ua-i': i }}>
            <Recorte recorte={recorte} assets={assets} />
          </span>
        ) : null
      })}
      <span className="ua-escena__numero" style={{ left: `${num.x}%`, top: `${(num.y / ALTO_ESCENA) * 100}%`, zIndex: num.z }}>
        <NumeroPapel edad={evento.edad} tema={tema} ancho={`${num.ancho}cqw`} />
      </span>
      {children}
    </div>
  )
}
