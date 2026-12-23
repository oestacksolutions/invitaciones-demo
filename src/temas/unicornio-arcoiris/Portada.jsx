import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import Cabecera from './secciones/Cabecera.jsx'
import Escena from './secciones/Escena.jsx'
import Marco from './secciones/Marco.jsx'
import './Portada.css'

// Portada simple (Estándar; Premium y Pro usan esta misma hasta que se construyan "Se arma el arcoíris" y "Un globo para vos"):
// papel crema con un marco fino dorado, la frase de la invitación, la escena de papel recortado (arcoíris, unicornio abrazando el
// número de la edad, nubes, globos, flores, estrellas y corazones) y "Tocá para abrir". Se funde (600 ms) al tocar, con Enter,
// Espacio o deslizando; con prefers-reduced-motion también (el fundido es lo único que se mueve).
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

  return (
    <button
      type="button"
      className={`ua-portada${abriendo ? ' ua-portada--fundido' : ''}`}
      style={{ '--ua-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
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
