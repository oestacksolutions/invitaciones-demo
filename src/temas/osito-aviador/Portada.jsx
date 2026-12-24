import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import './Portada.css'

// Portada.
// - Estándar: papel lavanda con estrellitas, la foto con marco beige fino, las nubes y el osito aviador, debajo el nombre, "1 añito"
//   y una flechita, y "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// - Premium y Pro (funciones.portadaAnimada) "Despega el avión" (Pro la hereda hasta tener "Un globo con tu nombre"): al principio
//   solo hay papel lavanda con una acuarela de cielo, tres nubes que se desplazan muy lento y estrellas que titilan; el osito aviador
//   cruza la pantalla de izquierda a derecha arrastrando con una cuerdita un cartel de tela que dice "¡Tocá para abrir!" (loop de
//   ~6 s con un leve sube y baja). Al tocar, Enter, Espacio o deslizar hacia arriba (~3,4 s): el avión acelera y sale por arriba a la
//   derecha dejando una estela punteada, el cartel se suelta y cae girando, las nubes se corren hacia los costados como un telón,
//   la foto aparece (scale 0,9 → 1 y de borrosa a nítida), el osito entra volando hasta su lugar de la tapa con un rebote, el nombre
//   se escribe, "1 añito" hace pop y aparece la flechita; y la portada se funde en la tapa. Todo es CSS (transform, opacity, filter,
//   clip-path): ver secciones/premium.css. Con prefers-reduced-motion: fundido de 600 ms y nada animándose.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const [salida, setSalida] = useState({ px: 0, x: 40, y: 30 }) // dónde estaba el avión al tocar (px y % de la portada): de ahí sale
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const raiz = useRef(null)
  const vuelo = useRef(null)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !reducido())

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    if (conMovimiento && vuelo.current && raiz.current) {
      // el avión sale desde donde esté ahora (el loop ya no cuenta)
      const v = vuelo.current.getBoundingClientRect()
      const r = raiz.current.getBoundingClientRect()
      setSalida({ px: Math.round(v.left - r.left), x: ((v.left - r.left + v.width * 0.8) / r.width) * 100, y: ((v.top - r.top + v.height / 2) / r.height) * 100 })
    }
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

  return (
    <button
      ref={raiz}
      type="button"
      className={['oa-portada', conMovimiento && 'oa-portada--animada', abriendo && (conMovimiento ? 'oa-portada--abriendo' : 'oa-portada--fundido')].filter(Boolean).join(' ')}
      style={{ '--oa-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--oa-total': `${APERTURA_PREMIUM.total}ms`, '--oa-salida': `${salida.px}px` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {conMovimiento && <span className="oa-portada__cielo" aria-hidden="true" />}
      <span className="oa-portada__contenido">
        <Escena tema={tema} conNube3={conMovimiento} />
        <Cabecera evento={evento} tema={tema} />
        {!conMovimiento && <span className="oa-portada__tocar">{textos.tocar}</span>}
      </span>
      {conMovimiento && (
        <>
          {abriendo && (
            <svg className="oa-estela" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <path className="oa-estela__linea" d={`M${salida.x} ${salida.y} C ${salida.x + 25} ${salida.y - 2}, ${salida.x + 55} ${salida.y - 12}, 110 -12`} />
            </svg>
          )}
          <span className="oa-vuelo" ref={vuelo} aria-hidden="true">
            <span className="oa-vuelo__bob">
              <span className="oa-cartel">
                <span className="oa-cartel__tela">
                  <span className="oa-cartel__texto">{textos.tocarCartel}</span>
                </span>
              </span>
              <svg className="oa-cuerda" viewBox="0 0 40 10" preserveAspectRatio="none" focusable="false">
                <path d="M0 5 Q 20 9 40 4" />
              </svg>
              <span className="oa-vuelo__avion">
                <Recorte recorte="ositoAvion" assets={assets} />
              </span>
            </span>
          </span>
        </>
      )}
    </button>
  )
}
