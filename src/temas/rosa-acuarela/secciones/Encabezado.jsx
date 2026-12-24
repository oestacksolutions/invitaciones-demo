import { DIMENSIONES, ENCABEZADO, ALTO_ENCABEZADO, POLAROID, SUELTOS } from '../composicion.js'
import { edadEnPalabras, textoCumple, textoSello } from '../edad.js'
import { Recorte } from './Adorno.jsx'
import { Corazon, Estrellita, IconoPin, IconoReloj } from './Iconos.jsx'

// Encabezado de la portada simple y de la tapa (decoración y textos, la misma composición en los dos). De arriba hacia abajo:
// una estrellita y un corazoncito a los costados de "¡Festejemos!" (Allura) y "MARTINA CUMPLE UNO" (Cormorant); las dos polaroids
// superpuestas y rotadas con su cinta washi, el sello redondo a la derecha con el moño debajo, el ramo asomando abajo a la izquierda y
// corazoncitos y estrellitas sueltos; "TE ESPERAMOS PARA FESTEJAR", "el primer cumple de Martina" (Allura), una línea fina con corazoncito,
// la fecha ("19 | JUNIO | 2027" y "SÁBADO") y la fila de la hora y el lugar. Posiciones en composicion.js (ENCABEZADO).
const [HUECO_X, HUECO_Y, HUECO_L] = [POLAROID.hueco.x, POLAROID.hueco.y, POLAROID.hueco.lado]
const [MARCO_W, MARCO_H] = POLAROID.marco

function Polaroid({ datos, assets, cinta, lado }) {
  const { foto, x, y, ancho, rotar } = datos
  const marco = assets.polaroidMarco
  const sombra = assets.polaroidMarcoSombra
  const m = 40
  return (
    <span
      className={`ra-polaroid ra-polaroid--${lado}`}
      style={{ left: `${x}%`, top: `${(y / ALTO_ENCABEZADO) * 100}%`, width: `${ancho}%`, '--ra-rot': `${rotar}deg`, zIndex: datos.z }}
    >
      {sombra && <img className="ra-polaroid__sombra" src={sombra} alt="" width={MARCO_W + 2 * m} height={MARCO_H + 2 * m} style={{ left: `${(-m / MARCO_W) * 100}%`, top: `${(-m / MARCO_H) * 100}%`, width: `${((MARCO_W + 2 * m) / MARCO_W) * 100}%` }} decoding="async" />}
      {assets[foto] && (
        <img
          className="ra-polaroid__foto"
          src={assets[foto]}
          alt=""
          style={{ left: `${(HUECO_X / MARCO_W) * 100}%`, top: `${(HUECO_Y / MARCO_H) * 100}%`, width: `${(HUECO_L / MARCO_W) * 100}%`, height: `${(HUECO_L / MARCO_H) * 100}%` }}
          decoding="async"
        />
      )}
      {marco && <img className="ra-polaroid__marco" src={marco} alt="" width={MARCO_W} height={MARCO_H} decoding="async" />}
      {assets.cintaWashi && (
        <img className="ra-cinta" src={assets.cintaWashi} alt="" width={DIMENSIONES.cintaWashi[0]} height={DIMENSIONES.cintaWashi[1]} style={{ left: `${cinta.x}%`, top: `${cinta.y}%`, width: `${cinta.ancho}%`, '--ra-rot': `${cinta.rotar}deg` }} decoding="async" />
      )}
    </span>
  )
}

// "SÁBADO" del evento (es-AR, en UTC para que no dependa del huso del navegador)
const diaSemana = (fecha) => {
  const [a, m, d] = fecha.split('-').map(Number)
  return new Intl.DateTimeFormat('es-AR', { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(a, m - 1, d)))
}
const mesDe = (fecha) => {
  const [a, m, d] = fecha.split('-').map(Number)
  return new Intl.DateTimeFormat('es-AR', { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(a, m - 1, d)))
}

export default function Encabezado({ evento, tema, saludo }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const { recepcion } = evento
  const [anio, , dia] = evento.fecha.split('-')
  const hora = recepcion.hora.length === 4 ? `0${recepcion.hora}` : recepcion.hora
  const { polaroidA, polaroidB, cintaA, cintaB, sello, mono, ramoEsquina2 } = ENCABEZADO
  const lugar = [recepcion.lugar, recepcion.localidad].filter(Boolean)
  return (
    <div className="ra-enc">
      <header className="ra-enc__titulo">
        <Estrellita className="ra-enc__estrellita" />
        <h1 className="ra-enc__h1">
          <span className={`ra-enc__festejemos${saludo ? ' ra-enc__festejemos--hola' : ''}`}>{saludo ?? textos.festejemos}</span>
          <span className="ra-enc__nombre">
            {nombre} {textos.cumple} {edadEnPalabras(evento.edad)}
          </span>
        </h1>
        <Corazon className="ra-enc__corazon" />
      </header>

      <div className="ra-fotos" style={{ '--ra-alto-n': ALTO_ENCABEZADO }} aria-hidden="true">
        <Polaroid datos={polaroidA} assets={assets} cinta={cintaA} lado="a" />
        <Polaroid datos={polaroidB} assets={assets} cinta={cintaB} lado="b" />
        {assets.ramoEsquina2 && (
          <span className="ra-obj ra-obj--ramo" style={{ left: `${ramoEsquina2.x}%`, top: `${(ramoEsquina2.y / ALTO_ENCABEZADO) * 100}%`, width: `${ramoEsquina2.ancho}%`, zIndex: ramoEsquina2.z }}>
            <Recorte recorte="ramoEsquina2" assets={assets} />
          </span>
        )}
        <span className="ra-sello" style={{ left: `${sello.x}%`, top: `${(sello.y / ALTO_ENCABEZADO) * 100}%`, width: `${sello.ancho}%`, zIndex: sello.z }}>
          <span className="ra-sello__texto">{textoSello(evento.edad, textos, evento.sello)}</span>
        </span>
        {assets.mono && (
          <span className="ra-obj ra-obj--mono" style={{ left: `${mono.x}%`, top: `${(mono.y / ALTO_ENCABEZADO) * 100}%`, width: `${mono.ancho}%`, zIndex: mono.z }}>
            <Recorte recorte="mono" assets={assets} />
          </span>
        )}
        {SUELTOS.map(({ tipo, x, y, tam }, i) => {
          const Dibujo = tipo === 'corazon' ? Corazon : Estrellita
          return (
            <span key={i} className={`ra-suelto ra-suelto--${tipo}`} style={{ left: `${x}%`, top: `${(y / ALTO_ENCABEZADO) * 100}%`, width: `${tam}%` }}>
              <Dibujo />
            </span>
          )
        })}
      </div>

      <p className="ra-enc__esperamos">{textos.esperamos}</p>
      <p className="ra-enc__cumple">{textoCumple(evento.edad, textos, nombre)}</p>
      <div className="ra-linea" aria-hidden="true">
        <Corazon />
      </div>
      <div className="ra-fecha">
        <p className="ra-fecha__fila">
          <span className="ra-fecha__num">{Number(dia)}</span>
          <span className="ra-fecha__mes">{mesDe(evento.fecha)}</span>
          <span className="ra-fecha__num">{anio}</span>
        </p>
        <p className="ra-fecha__dia">{diaSemana(evento.fecha)}</p>
      </div>
      <div className="ra-datos">
        <p className="ra-dato">
          <IconoReloj className="ra-dato__icono" />
          <span>{hora} H</span>
        </p>
        <p className="ra-dato ra-dato--lugar">
          <IconoPin className="ra-dato__icono" />
          <span>
            {lugar.map((l) => (
              <span key={l} className="ra-dato__linea">
                {l}
              </span>
            ))}
          </span>
        </p>
      </div>
    </div>
  )
}
