import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE, PORTADA_BRILLOS, PORTADA_RAMOS } from './composicion.js'
import { Recorte } from './secciones/Adorno.jsx'
import Encabezado from './secciones/Encabezado.jsx'
import { Corazon, Estrellita } from './secciones/Iconos.jsx'
import './Portada.css'

// Portada.
// - Estándar: el bloque de arriba de la invitación (título, polaroids con washi, sello, ramo, textos, fecha y fila de datos) sobre el
//   papel crema, y "Tocá para abrir" chico abajo. Se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// - Premium (funciones.portadaAnimada) "Se pegan las fotos": al principio solo hay papel crema con un ramo arriba a la izquierda y otro
//   abajo a la derecha, corazoncitos y estrellitas que titilan, "¡Festejemos!" escrito en el medio y "Tocá para abrir" que respira. Al
//   tocar, Enter, Espacio o deslizar hacia arriba (~3,6 s): los ramos se corren hacia afuera y se desvanecen, "¡Festejemos!" sube a su
//   lugar, la polaroid grande cae girando y rebota, después la chica, las cintas washi se pegan (scaleX), el sello cae y rebota, el moño
//   se balancea, el nombre aparece, "el primer cumple de Martina" se escribe (clip-path), la línea se dibuja y suben la fecha y los datos;
//   al final la portada se funde en la tapa y se quita. Es el mismo Encabezado de Estándar: las animaciones son CSS (transform, opacity,
//   clip-path; ver secciones/premium.css) sobre sus piezas. Con prefers-reduced-motion se comporta como la de Estándar.
// - Pro hereda la de Premium hasta que se haga la propia ("Un sobre con tu nombre").
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const [subida, setSubida] = useState(0) // px que sube "¡Festejemos!" desde el medio de la portada hasta su lugar
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const raiz = useRef(null)
  const { textos, assets } = tema
  const animada = Boolean(funciones?.portadaAnimada)
  // con movimiento reducido la portada animada se comporta como la simple
  const [conMovimiento] = useState(() => animada && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => () => clearTimeout(timer.current), [])

  // "¡Festejemos!" arranca en el medio de la portada: se mide cuánto le falta para llegar a su lugar
  useLayoutEffect(() => {
    if (!conMovimiento || !raiz.current) return
    const r = raiz.current.getBoundingClientRect()
    const f = raiz.current.querySelector('.ra-enc__festejemos')?.getBoundingClientRect()
    if (f) setSubida(Math.round(r.top + r.height * 0.42 - (f.top + f.height / 2)))
  }, [conMovimiento])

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

  const clases = ['ra-portada', conMovimiento && 'ra-portada--animada', abriendo && (conMovimiento ? 'ra-portada--abriendo' : 'ra-portada--fundido')]
  return (
    <button
      ref={raiz}
      type="button"
      className={clases.filter(Boolean).join(' ')}
      style={{ '--ra-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ra-total': `${APERTURA_PREMIUM.total}ms`, '--ra-salida': `${APERTURA_PREMIUM.salida}ms`, '--ra-subida': `${subida}px` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="ra-portada__contenido">
        <Encabezado evento={evento} tema={tema} />
        <span className="ra-portada__tocar">{textos.tocar}</span>
      </span>
      {conMovimiento && (
        <span className="ra-portada__extra" aria-hidden="true">
          {PORTADA_RAMOS.map(({ recorte, lado, ancho }) => (
            <span key={recorte} className={`ra-pramo ra-pramo--${lado}`} style={{ width: `${ancho}%` }}>
              <span className="ra-pramo__giro">
                <Recorte recorte={recorte} assets={assets} />
              </span>
            </span>
          ))}
          {PORTADA_BRILLOS.map(({ tipo, x, y, tam, retraso }, i) => {
            const Dibujo = tipo === 'corazon' ? Corazon : Estrellita
            return (
              <span key={i} className={`ra-brillo ra-brillo--${tipo}`} style={{ left: `${x}%`, top: `${y}%`, width: tam, '--ra-retraso': `${retraso}ms` }}>
                <Dibujo />
              </span>
            )
          })}
        </span>
      )}
    </button>
  )
}
