import { ALTO_ESCENA, SUELTOS, TAPA } from '../composicion.js'
import { Recorte } from './Adorno.jsx'

// Escena de la portada y la tapa (decoración, aria-hidden): la foto (foto-1) en un marco rectangular de borde beige fino, con una
// nube chica asomando arriba a la izquierda, una nube grande abajo a la izquierda, el osito aviador delante abajo a la derecha,
// superpuesto al borde de la foto, y estrellitas doradas sueltas. Posiciones y anchos en composicion.js (TAPA y SUELTOS), en % de la
// caja de la escena; capas en base.css. También sirve para el cierre (foto-2) con otra disposición: ver Confirmacion.jsx.
const RECORTES = ['nube2', 'nube1', 'ositoAvion']

export default function Escena({ tema }) {
  const { assets } = tema
  const f = TAPA.foto
  return (
    <div className="oa-escena" style={{ '--oa-alto-n': ALTO_ESCENA }} aria-hidden="true">
      {assets.foto1 && (
        <span className="oa-foto oa-escena__foto" style={{ left: `${f.x}%`, top: `${(f.y / ALTO_ESCENA) * 100}%`, width: `${f.ancho}%`, zIndex: f.z }}>
          <img src={assets.foto1} alt="" width="800" height="1001" decoding="async" />
        </span>
      )}
      {RECORTES.map((r) => {
        const { x, y, ancho, z } = TAPA[r]
        return (
          <span key={r} className={`oa-obj oa-obj--${r}`} style={{ left: `${x}%`, top: `${(y / ALTO_ESCENA) * 100}%`, width: `${ancho}%`, zIndex: z }}>
            <Recorte recorte={r} assets={assets} />
          </span>
        )
      })}
      {SUELTOS.map(({ n, x, y, ancho }) => {
        const recorte = `estrella${n}`
        return assets[recorte] ? (
          <span key={recorte} className="oa-obj oa-obj--suelto" style={{ left: `${x}%`, top: `${(y / ALTO_ESCENA) * 100}%`, width: `${ancho}%`, zIndex: 5 }}>
            <Recorte recorte={recorte} assets={assets} />
          </span>
        ) : null
      })}
    </div>
  )
}
