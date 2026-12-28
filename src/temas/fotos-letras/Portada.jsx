import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE, ESCENA, SOBRE_PREMIUM } from './composicion.js'
import { Recorte } from './secciones/Recorte.jsx'
import Tarjeta from './Tarjeta.jsx'
import './Portada.css'

// Portada.
// - Estándar "La mesa": la referencia fotografiada, quieta. Sobre el lino (fondo-lino), el sobre rosa abierto detrás de la tarjeta y corrido
//   abajo a la derecha, la flor de papel asomando arriba a la izquierda, la cinta abajo a la derecha cruzando el borde del sobre, y la tarjeta
//   encima, apenas girada, con su sombra; abajo, "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// - Premium (funciones.portadaAnimada) "Sale del sobre": al principio, el lino, la flor arriba a la izquierda y, en el centro, el sobre abierto
//   con la tarjeta ADENTRO (solo asoma su borde de arriba: el sobre es una imagen en dos capas, fondo y frente recortado, y la tarjeta va en
//   el medio); la cinta lo cruza por delante y "Tocá para abrir" respira. Al tocar, Enter, Espacio o deslizar hacia arriba (~3,3 s): la cinta
//   se desliza afuera y se desvanece; la tarjeta sube, sale del sobre, se endereza (de -4° a 0°) y crece hasta el tamaño de la tapa mientras el
//   sobre baja y se desvanece y la flor se corre hacia afuera; el lino se funde a blanco; las fotos aparecen de a una (fundido y zoom hacia
//   atrás), cada letra cae como un sello sobre su foto y la columna derecha entra en orden (torta, nombre que se escribe, "CUMPLE UNO",
//   frase, línea vertical que se dibuja, fecha, dirección y confirmación). Termina en la tapa de Estándar, sin saltos, y la portada se quita.
//   Todo es CSS (transform, opacity, filter y clip-path; ver Portada.css). Con prefers-reduced-motion se comporta como la de Estándar.
// - Pro hereda la de Premium hasta que se haga la propia ("Tu nombre en el sobre").
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => Boolean(funciones?.portadaAnimada) && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, conMovimiento ? APERTURA_PREMIUM.total : APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    const dx = hasta.clientX - desde.clientX
    const dy = hasta.clientY - desde.clientY
    if (conMovimiento) {
      // la portada animada pide deslizar hacia arriba
      if (-dy > SALTO_DESLIZAR && -dy > Math.abs(dx)) abrir()
    } else if (Math.hypot(dx, dy) > SALTO_DESLIZAR) abrir()
  }

  const pieza = (recorte, clave) => (
    <span className={`fl-escena__${clave}`} aria-hidden="true" style={{ '--giro': `${ESCENA[clave].rotar}deg` }}>
      <Recorte recorte={recorte} assets={assets} />
    </span>
  )

  const S = SOBRE_PREMIUM
  const estilo = conMovimiento
    ? {
        '--fl-total': `${APERTURA_PREMIUM.total}ms`,
        '--fl-k-sobre': S.ancho,
        '--fl-k-alto': (S.ancho * S.proporcion).toFixed(4),
        '--fl-centro-y': `${S.centroY}cqh`,
        '--fl-escala0': S.tarjeta.escala,
        '--fl-giro0': `${S.tarjeta.rotar}deg`,
        '--fl-nido': S.tarjeta.nido,
        '--fl-boca': `polygon(${S.boca})`,
      }
    : { '--fl-fundido': `${APERTURA_SIMPLE.fundido}ms` }
  const clases = ['fl-portada', conMovimiento && 'fl-portada--animada', abriendo && (conMovimiento ? 'fl-portada--abriendo' : 'fl-portada--fundido')]

  return (
    <button type="button" className={clases.filter(Boolean).join(' ')} style={estilo} aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])} onClick={abrir} onTouchStart={alEmpezarToque} onTouchEnd={alTerminarToque}>
      {conMovimiento ? (
        <span className="fl-escena fl-escena--sale">
          <span className="fl-p-sobre fl-p-sobre--fondo" aria-hidden="true">
            <Recorte recorte="sobre" assets={assets} />
          </span>
          <span className="fl-p-tarjeta">
            <Tarjeta evento={evento} tema={tema} />
          </span>
          <span className="fl-p-sobre fl-p-sobre--frente" aria-hidden="true">
            {assets.sobre && <img className="fl-obj__img" src={assets.sobre} alt="" width="560" height="700" decoding="async" />}
          </span>
          <span className="fl-p-cinta" aria-hidden="true">
            <Recorte recorte="cinta" assets={assets} />
          </span>
          <span className="fl-p-flor" aria-hidden="true">
            <Recorte recorte="flor" assets={assets} />
          </span>
        </span>
      ) : (
        <span className="fl-escena">
          {pieza('sobre', 'sobre')}
          <span className="fl-escena__tarjeta" style={{ '--giro': `${ESCENA.tarjeta.rotar}deg` }}>
            <Tarjeta evento={evento} tema={tema} />
          </span>
          {pieza('flor', 'flor')}
          {pieza('cinta', 'cinta')}
        </span>
      )}
      <span className="fl-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
