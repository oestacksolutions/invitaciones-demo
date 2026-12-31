import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, ESCENA, SOBRE_PREMIUM } from './composicion.js'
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
// - Pro (funciones.invitadoPersonal) "Tu nombre en el sobre": antes, el sobre cerrado (sobre-cerrado, apenas girado) con la dirección escrita
//   a mano: "Para" y el nombre del invitado (con ?i=CODIGO; sin código o con uno inválido, "Para vos"), que se escribe de izquierda a derecha
//   al cargar (~1,8 s), la flor y la cinta. Al tocar, el sobre se da vuelta (el frente cerrado gira hasta quedar de canto y, a mitad del giro,
//   lo reemplaza el sobre abierto con la tarjeta adentro) y sigue la secuencia de Premium, con sus tiempos corridos APERTURA_PRO.previa
//   (~4,4 s en total). Con prefers-reduced-motion: el sobre cerrado con el nombre ya escrito y un fundido de 600 ms.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, invitado, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const nombreInvitado = invitado?.nombre ?? textos.paraVos // sin código o con un código que no existe: "Para vos"
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  const total = pro ? APERTURA_PRO.total : APERTURA_PREMIUM.total

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, conMovimiento ? total : APERTURA_SIMPLE.fundido)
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
  const estilo = animada
    ? {
        '--fl-total': `${total}ms`,
        '--fl-d': pro ? `${APERTURA_PRO.previa}ms` : '0ms',
        '--fl-fundido': `${APERTURA_SIMPLE.fundido}ms`,
        '--fl-largo': Math.max(nombreInvitado.length, 6),
        '--fl-k-sobre': S.ancho,
        '--fl-k-alto': (S.ancho * S.proporcion).toFixed(4),
        '--fl-centro-y': `${S.centroY}cqh`,
        '--fl-escala0': S.tarjeta.escala,
        '--fl-giro0': `${S.tarjeta.rotar}deg`,
        '--fl-nido': S.tarjeta.nido,
        '--fl-boca': `polygon(${S.boca})`,
      }
    : { '--fl-fundido': `${APERTURA_SIMPLE.fundido}ms` }
  const clases = ['fl-portada', conMovimiento && 'fl-portada--animada', pro && 'fl-portada--pro', pro && !conMovimiento && 'fl-portada--cerrada', abriendo && (conMovimiento ? 'fl-portada--abriendo' : 'fl-portada--fundido')]

  return (
    <button type="button" className={clases.filter(Boolean).join(' ')} style={estilo} aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0]) + (pro ? `. ${textos.para} ${nombreInvitado}` : '')} onClick={abrir} onTouchStart={alEmpezarToque} onTouchEnd={alTerminarToque}>
      {pro ? (
        <span className="fl-escena fl-escena--sale">
          <span className="fl-p-a">
            <span className="fl-p-cerrado" aria-hidden="true">
              <Recorte recorte="sobreCerrado" assets={assets} />
              <span className="fl-dir">
                <span className="fl-dir__para">{textos.para}</span>
                <span className="fl-dir__nombre">
                  <span className="fl-dir__tinta">{nombreInvitado}</span>
                </span>
              </span>
            </span>
          </span>
          {conMovimiento && (
            <span className="fl-p-b">
              <span className="fl-p-sobre fl-p-sobre--fondo" aria-hidden="true">
                <Recorte recorte="sobre" assets={assets} />
              </span>
              <span className="fl-p-tarjeta">
                <Tarjeta evento={evento} tema={tema} />
              </span>
              <span className="fl-p-sobre fl-p-sobre--frente" aria-hidden="true">
                {assets.sobre && <img className="fl-obj__img" src={assets.sobre} alt="" width="560" height="700" decoding="async" />}
              </span>
            </span>
          )}
          <span className="fl-p-cinta" aria-hidden="true">
            <Recorte recorte="cinta" assets={assets} />
          </span>
          <span className="fl-p-flor" aria-hidden="true">
            <Recorte recorte="flor" assets={assets} />
          </span>
        </span>
      ) : conMovimiento ? (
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
