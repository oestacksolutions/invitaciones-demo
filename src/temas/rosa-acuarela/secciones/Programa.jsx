import { Corazon, IconoCampana, IconoCotillon, IconoRegalito, IconoTorta, IconoVela } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Itinerario": el título en Allura con un corazoncito a la izquierda y la rama fina a la derecha; cada ítem de evento.programa (hora,
// título, descripción y, si se quiere, icono) en un círculo de rosa viejo con un ícono blanco de línea fina, alternando izquierda y
// derecha y unidos por una línea punteada curva (SVG) con flechitas. El ícono sale de evento.programa[i].icono, o se deduce del título.
const ICONOS = { torta: IconoTorta, vela: IconoVela, campana: IconoCampana, regalito: IconoRegalito, cotillon: IconoCotillon }
const deducir = (texto = '') => {
  const t = texto.toLowerCase()
  if (/torta|pastel|soplar/.test(t)) return 'torta'
  if (/vela/.test(t)) return 'vela'
  if (/lleg|bienvenid|recib|merienda|comida|almuerzo|cena|plato/.test(t)) return 'campana'
  if (/sorpresa|regalo|recuerdo|souvenir/.test(t)) return 'regalito'
  return 'cotillon'
}

// Línea punteada que pasa por el centro de cada círculo (x = 14 % o 86 % del ancho; y, en el medio de su fila)
function Camino({ n }) {
  const ys = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100)
  const xs = ys.map((_, i) => (i % 2 ? 86 : 14))
  let d = `M${xs[0]} ${ys[0]}`
  for (let i = 1; i < n; i++) {
    const m = (ys[i - 1] + ys[i]) / 2
    d += ` C${xs[i - 1]} ${m} ${xs[i]} ${m} ${xs[i]} ${ys[i]}`
  }
  return (
    <svg className="ra-camino" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false" data-aparece>
      <path className="ra-camino__linea" d={d} />
    </svg>
  )
}

export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const items = (evento.programa ?? []).slice(0, 6)
  return (
    <Seccion funciones={funciones} clase="ra-programa" id="ra-programa">
      <h2 className="ra-titulo">
        <Corazon className="ra-titulo__corazon ra-titulo__corazon--izq" />
        <span className="ra-titulo__texto">{textos.programa}</span>
        {assets.ramaFina && <img className="ra-titulo__rama ra-titulo__rama--der" src={assets.ramaFina} alt="" width="300" height="503" aria-hidden="true" data-aparece decoding="async" />}
      </h2>
      <div className="ra-prog">
        {items.length > 1 && <Camino n={items.length} />}
        {items.length > 1 &&
          items.slice(1).map((_, i) => (
            <svg key={i} className={`ra-prog__flecha ra-prog__flecha--${i % 2 ? 'der' : 'izq'}`} style={{ top: `${((i + 1) / items.length) * 100}%` }} viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-aparece>
              <path d="M7 9L12 15L17 9" />
            </svg>
          ))}
        <ol className="ra-prog__lista">
          {items.map((item, i) => {
            const Icono = ICONOS[item.icono] ?? ICONOS[deducir(item.texto)]
            return (
              <li key={`${item.hora}-${item.texto}`} className={`ra-prog__item ra-prog__item--${i % 2 ? 'der' : 'izq'}`} data-aparece>
                <span className="ra-prog__circulo" aria-hidden="true">
                  <Icono />
                </span>
                <div className="ra-prog__texto">
                  <p className="ra-prog__hora">{item.hora} h</p>
                  <p className="ra-prog__titulo">{item.texto}</p>
                  {item.descripcion && <p className="ra-prog__desc">{item.descripcion}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </Seccion>
  )
}
