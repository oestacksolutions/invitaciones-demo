import { hiloDelGlobo } from '../composicion.js'
import { Recorte } from './Recorte.jsx'
import Seccion from './Seccion.jsx'

// "Mi año en globos": las fotos de evento.galeria (de la segunda en adelante, foto-2…foto-5; la primera es la del globo de la tarjeta) en
// globos redondos con borde fino beige y un texto corto abajo (galeria[i].texto). De cada globo sale un hilo (SVG) y todos bajan juntos a la
// patita del osito (el mismo de la tarjeta, espejado, con el brazo en alto). Con funciones.animaciones los globos suben uno por uno al entrar
// y se mecen apenas (sin mecerse con prefers-reduced-motion).
const ANCHO = 100 // unidades del SVG de los hilos (= el ancho del bloque)
const ALTO_HILOS = 34
const PATA = { x: 49, y: ALTO_HILOS } // dónde llegan los hilos: la patita del osito

export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const todas = (evento.galeria ?? []).map((f) => ({ ...f, url: assets[f.src] })).filter((f) => f.url)
  const fotos = (todas.length > 1 ? todas.slice(1) : todas).slice(0, 4)
  const n = fotos.length
  const centros = fotos.map((_, i) => ((i + 0.5) * ANCHO) / n)

  return (
    <Seccion funciones={funciones} clase="os-galeria" id="os-galeria">
      <h2 className="os-titulo-seccion" data-aparece>
        {textos.historia}
      </h2>
      {n > 0 && (
        <div className="os-globos" style={{ '--n': n }}>
          <ul className="os-globos__fila">
            {fotos.map((f, i) => (
              <li key={f.src} className="os-globos__col" data-aparece style={{ '--i': i }}>
                <span className="os-globos__globo">
                  <img src={f.url} alt={f.alt ?? ''} width="104" height="118" loading="lazy" decoding="async" />
                </span>
                {f.texto && <span className="os-globos__texto">{f.texto}</span>}
                <span className="os-globos__nexo" aria-hidden="true" />
              </li>
            ))}
          </ul>
          {/* los hilos bajan juntos a la patita del osito */}
          <svg className="os-globos__hilos" viewBox={`0 0 ${ANCHO} ${ALTO_HILOS}`} aria-hidden="true" focusable="false" data-aparece>
            {centros.map((x, i) => (
              <path key={i} pathLength="1" d={hiloDelGlobo({ x, y: 0 }, { x: PATA.x + (i - (n - 1) / 2) * 0.6, y: PATA.y })} />
            ))}
          </svg>
          <span className="os-globos__osito" aria-hidden="true">
            <span className="os-globos__espejo">
              <Recorte recorte="osito" assets={assets} />
            </span>
          </span>
        </div>
      )}
      {evento.fotosDeEjemplo && <p className="os-nota">Fotos de ejemplo</p>}
    </Seccion>
  )
}
