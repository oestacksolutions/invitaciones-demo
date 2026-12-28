import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE, ESCENA } from './composicion.js'
import { Recorte } from './secciones/Recorte.jsx'
import Tarjeta from './Tarjeta.jsx'
import './Portada.css'

// Portada.
// - Estándar "La mesa" (hoy la única): la referencia fotografiada, quieta. Sobre el lino (fondo-lino), el sobre rosa abierto detrás de la
//   tarjeta y corrido abajo a la derecha, la flor de papel asomando arriba a la izquierda, la cinta abajo a la derecha cruzando el borde del
//   sobre, y la tarjeta encima, apenas girada, con su sombra; abajo, "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o
//   deslizando (también con prefers-reduced-motion). Sin animaciones. Estilos en Portada.css (.fl-escena*).
// - Premium "Sale del sobre" y Pro "Tu nombre en el sobre": pendientes (hoy se ven como la de Estándar). Plan en composicion.js.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > SALTO_DESLIZAR) abrir()
  }

  const pieza = (recorte, clave) => (
    <span className={`fl-escena__${clave}`} aria-hidden="true" style={{ '--giro': `${ESCENA[clave].rotar}deg` }}>
      <Recorte recorte={recorte} assets={assets} />
    </span>
  )

  return (
    <button
      type="button"
      className={['fl-portada', abriendo && 'fl-portada--fundido'].filter(Boolean).join(' ')}
      style={{ '--fl-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="fl-escena">
        {pieza('sobre', 'sobre')}
        <span className="fl-escena__tarjeta" style={{ '--giro': `${ESCENA.tarjeta.rotar}deg` }}>
          <Tarjeta evento={evento} tema={tema} />
        </span>
        {pieza('flor', 'flor')}
        {pieza('cinta', 'cinta')}
      </span>
      <span className="fl-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
