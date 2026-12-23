import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import './Portada.css'

// Portada simple (Estándar): papel rosado con la escena de bordados (nubes, globo, calesita con su caballito, estrellas fugaces y
// perlas), "¡Te invito a mi cumple!", el nombre, "cumple" y la edad enorme, y "Tocá para abrir". Se funde (600 ms) al tocar,
// con Enter, Espacio o deslizando; con prefers-reduced-motion también (sin movimiento extra).
// Las portadas animadas de Premium ("Llega el globo") y Pro ("Tu calesita") se agregan en sus tareas.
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
      className={`nc-portada${abriendo ? ' nc-portada--fundido' : ''}`}
      style={{ '--nc-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', evento.nombres[0])}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Escena assets={assets} />
      <Cabecera evento={evento} tema={tema}>
        <span className="nc-portada__tocar">{textos.tocar}</span>
      </Cabecera>
    </button>
  )
}
