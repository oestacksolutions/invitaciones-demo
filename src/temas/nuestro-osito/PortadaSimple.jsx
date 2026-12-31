import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE, ESCENA } from './composicion.js'
import Tarjeta from './Tarjeta.jsx'
import './Portada.css'

// Portada simple, Estándar "Sobre las hojas" (y Premium/Pro con prefers-reduced-motion: Portada.jsx elige): la referencia fotografiada, quieta. Sobre las hojas blancas (fondo-hojas; fondo-hojas-ancho en
// pantallas anchas), la tarjeta centrada, apenas girada y con su sombra suave; abajo, "Tocá para abrir". Se funde (600 ms) al tocar, con
// Enter, Espacio o deslizando. Las portadas de Premium y Pro (osito, caja) se suman en sus tareas.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function PortadaSimple({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos } = tema

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.()
    setAbriendo(true)
    timer.current = setTimeout(() => onAbierta?.(), APERTURA_SIMPLE.fundido)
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

  const estilo = {
    '--os-fundido': `${APERTURA_SIMPLE.fundido}ms`,
    '--os-giro': `${ESCENA.tarjeta.rotar}deg`,
    '--os-ancho': `${ESCENA.tarjeta.ancho}cqw`,
    '--os-max': `${ESCENA.tarjeta.maxPx}px`,
    '--os-apaisado': ESCENA.apaisado,
  }
  return (
    <button
      type="button"
      className={['os-portada', abriendo && 'os-portada--fundido'].filter(Boolean).join(' ')}
      style={estilo}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="os-escena">
        <span className="os-escena__tarjeta">
          <Tarjeta evento={evento} tema={tema} />
        </span>
      </span>
      <span className="os-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
