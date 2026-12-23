import Adorno from './Adorno.jsx'
import { iconoDe } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Así va a ser la fiesta": un camino de papel con los colores del arcoíris que serpentea de lado a lado; cada actividad
// (evento.programa) va en una nubecita (CSS) con la hora en Fredoka, la actividad en Quicksand y un ícono de línea fina frambuesa.
// La torta asoma de un costado.
const COLORES = ['rosa', 'amarillo', 'menta', 'celeste', 'lila']

// El camino pasa por el centro de cada nubecita (x = 30 % o 70 % del ancho, y en el medio de su fila)
function Camino({ n }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100)
  const xs = ys.map((_, i) => (i % 2 ? 70 : 30))
  let d = `M${xs[0]} 0 L${xs[0]} ${ys[0]}`
  for (let i = 1; i < n; i++) {
    const m = (ys[i - 1] + ys[i]) / 2
    d += ` C${xs[i - 1]} ${m} ${xs[i]} ${m} ${xs[i]} ${ys[i]}`
  }
  d += ` L${xs[n - 1]} 100`
  return (
    <svg className="ua-camino" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-aparece>
      {COLORES.map((c, k) => (
        <path key={c} className={`ua-camino__banda ua-camino__banda--${c}`} pathLength="1" d={d} transform={`translate(${(k - 2) * 1.5} 0)`} />
      ))}
    </svg>
  )
}

export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const items = evento.programa ?? []
  return (
    <Seccion funciones={funciones} clase="ua-programa" id="ua-programa">
      <Adorno recorte="torta" assets={assets} clase="ua-adorno--izq" ancho={24} />
      <h2 className="ua-titulo">{textos.programa}</h2>
      <div className="ua-ruta">
        {items.length > 0 && <Camino n={items.length} />}
        <ol className="ua-ruta__lista">
          {items.map(({ hora, texto }, i) => {
            const Icono = iconoDe(texto)
            return (
              <li key={texto} className={`ua-ruta__item ua-ruta__item--${i % 2 ? 'der' : 'izq'}`}>
                <div className="ua-nubecita" data-aparece style={{ '--ua-turno': i }}>
                  <Icono className="ua-icono ua-nubecita__icono" />
                  <span className="ua-nubecita__texto">
                    <time className="ua-nubecita__hora">{hora}</time>
                    <span className="ua-nubecita__actividad">{texto}</span>
                  </span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Seccion>
  )
}
