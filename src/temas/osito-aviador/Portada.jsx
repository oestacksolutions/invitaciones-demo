import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import './Portada.css'

// Portada simple (Estándar): papel lavanda con estrellitas, la foto con marco beige fino, las nubes y el osito aviador, debajo el
// nombre, "1 añito" y una flechita, y "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o deslizando; con
// prefers-reduced-motion también. Las portadas animadas de Premium ("Despega el avión") y Pro ("Un globo con tu nombre") se hacen aparte.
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
      className={['oa-portada', abriendo && 'oa-portada--fundido'].filter(Boolean).join(' ')}
      style={{ '--oa-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="oa-portada__contenido">
        <Escena tema={tema} />
        <Cabecera evento={evento} tema={tema} />
        <span className="oa-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
