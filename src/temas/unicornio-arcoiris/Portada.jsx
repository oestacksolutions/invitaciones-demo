import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import Marco from './secciones/Marco.jsx'
import './Portada.css'

// Portada.
// - Estándar: papel crema con un marco fino dorado, la frase de la invitación, la escena de papel recortado (arcoíris, unicornio
//   abrazando el número de la edad, nubes, globos, flores, estrellas y corazones) y "Tocá para abrir". Se funde (600 ms) al tocar,
//   con Enter, Espacio o deslizando.
// - Premium y Pro (funciones.portadaAnimada) "Se arma el arcoíris" (Pro la hereda hasta tener "Un globo para vos"): al principio
//   solo están las nubes de abajo, las estrellas titilan y "Tocá para abrir" respira. Al tocar, Enter, Espacio o deslizar hacia arriba
//   (~3,4 s) la escena se arma pieza por pieza, con rebote suave de papel: el arcoíris se abre en abanico, las nubes se acomodan, el
//   unicornio asoma desde atrás de la nube, el número crece, la corona cae y se apoya, la cinta se desenrolla, los globos suben, las
//   flores crecen y aparecen los textos de arriba; y la portada se funde en la tapa. Todo es CSS (transform, opacity, filter, clip-path):
//   ver secciones/premium.css. Con prefers-reduced-motion: fundido de 600 ms y nada animándose.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos } = tema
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

  return (
    <button
      type="button"
      className={['ua-portada', conMovimiento && 'ua-portada--animada', abriendo && (conMovimiento ? 'ua-portada--abriendo' : 'ua-portada--fundido')].filter(Boolean).join(' ')}
      style={{ '--ua-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ua-total': `${APERTURA_PREMIUM.total}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Marco />
      <span className="ua-portada__contenido">
        <Cabecera evento={evento} tema={tema} />
        <Escena evento={evento} tema={tema} />
        <span className="ua-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
