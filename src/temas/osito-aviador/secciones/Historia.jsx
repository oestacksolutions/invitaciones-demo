import { Recorte } from './Adorno.jsx'
import Seccion from './Seccion.jsx'

// "Mis logros del año": cada logro (evento.logros, editable) va dentro de una nube de CSS (blanca, con borde celeste suave y sombra
// leve) con el texto en Caveat. Las nubes van en zigzag (izquierda, derecha, izquierda…), unidas por un caminito punteado curvo
// (SVG) con una estrellita dorada en cada curva. Abajo, foto-logros con el mismo marco y una estrellita.
// El camino pasa por el centro de cada nube (x = 32 % o 68 % del ancho, y en el medio de su fila).
function Camino({ n }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100)
  const xs = ys.map((_, i) => (i % 2 ? 68 : 32))
  let d = `M${xs[0]} ${ys[0]}`
  for (let i = 1; i < n; i++) {
    const m = (ys[i - 1] + ys[i]) / 2
    d += ` C${xs[i - 1]} ${m} ${xs[i]} ${m} ${xs[i]} ${ys[i]}`
  }
  return (
    <svg className="oa-camino" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-aparece>
      <path className="oa-camino__linea" d={d} />
    </svg>
  )
}

export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const logros = evento.logros ?? []
  return (
    <Seccion funciones={funciones} clase="oa-historia" id="oa-historia">
      <h2 className="oa-titulo">{textos.historia}</h2>
      <div className="oa-logros">
        {logros.length > 1 && <Camino n={logros.length} />}
        <ol className="oa-logros__lista">
          {logros.map((logro, i) => (
            <li key={logro} className={`oa-logros__item oa-logros__item--${i % 2 ? 'der' : 'izq'}`}>
              <div className="oa-nube" data-aparece style={{ '--oa-turno': i }}>
                <span className="oa-nube__texto">{logro}</span>
              </div>
              {i < logros.length - 1 && (
                <span className="oa-logros__estrella" data-aparece style={{ '--oa-turno': i }} aria-hidden="true">
                  <Recorte recorte={`estrella${[3, 6, 8][i % 3]}`} assets={assets} diferida />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
      {assets.fotoLogros && (
        <div className="oa-logros__foto" aria-hidden="true">
          <span className="oa-foto oa-foto--cuadrada" data-aparece>
            <img src={assets.fotoLogros} alt="" width="700" height="700" loading="lazy" decoding="async" />
          </span>
          <span className="oa-logros__estrellita">
            <Recorte recorte="estrella2" assets={assets} diferida />
          </span>
        </div>
      )}
    </Seccion>
  )
}
