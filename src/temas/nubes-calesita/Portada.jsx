import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import './Portada.css'

// Portada.
// - Estándar: papel rosado con la escena de bordados (nubes, globo, calesita con su caballito, estrellas fugaces y perlas),
//   "¡Te invito a mi cumple!", el nombre, "cumple" y la edad enorme, y "Tocá para abrir". Se funde (600 ms) al tocar, con Enter,
//   Espacio o deslizando.
// - Premium y Pro (funciones.portadaAnimada) "Llega el globo": la misma portada, pero el globo baja despacio y flota, las nubes se
//   mecen, las perlas titilan y "Tocá para abrir" respira. Al tocar, Enter, Espacio o deslizar hacia arriba (~3,2 s): el globo sale
//   por arriba, las nubes se abren como un telón y vuelven, las estrellas fugaces cruzan la pantalla, la edad hace "pop" con una
//   lluvia corta de perlitas y la portada se funde en la tapa. Todo es CSS (transform, opacity): ver Portada.css.
//   Con prefers-reduced-motion: fundido de 600 ms y nada flotando.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento
const PERLAS_LLUVIA = [1, 2, 3, 4, 5, 6, 7, 8]

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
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

  const clases = ['nc-portada', conMovimiento && 'nc-portada--animada', abriendo && (conMovimiento ? 'nc-portada--abriendo' : 'nc-portada--fundido')].filter(Boolean).join(' ')

  return (
    <button
      type="button"
      className={clases}
      style={{ '--nc-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--nc-total': `${APERTURA_PREMIUM.total}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Escena assets={assets} />
      {conMovimiento && abriendo && (
        <span className="nc-lluvia" aria-hidden="true">
          {PERLAS_LLUVIA.map((n, i) =>
            assets[`perla${n}`] ? <img key={n} className="nc-lluvia__perla" src={assets[`perla${n}`]} alt="" style={{ '--nc-i': i }} /> : null,
          )}
        </span>
      )}
      <Cabecera evento={evento} tema={tema}>
        <span className="nc-portada__tocar">{textos.tocar}</span>
      </Cabecera>
    </button>
  )
}
