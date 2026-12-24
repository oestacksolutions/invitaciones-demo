import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import Encabezado from './secciones/Encabezado.jsx'
import './Portada.css'

// Portada simple (Estándar): el bloque de arriba de la invitación (título, polaroids con washi, sello, ramo, textos, fecha y fila de
// datos) sobre el papel crema, y "Tocá para abrir" chico abajo. Se funde (600 ms) al tocar, con Enter, Espacio o deslizando; con
// prefers-reduced-motion también. Las portadas animadas de Premium ("Se pegan las fotos") y Pro ("Un sobre con tu nombre") se hacen aparte.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, onAbierta, onGesto }) {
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

  return (
    <button
      type="button"
      className={['ra-portada', abriendo && 'ra-portada--fundido'].filter(Boolean).join(' ')}
      style={{ '--ra-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="ra-portada__contenido">
        <Encabezado evento={evento} tema={tema} />
        <span className="ra-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
