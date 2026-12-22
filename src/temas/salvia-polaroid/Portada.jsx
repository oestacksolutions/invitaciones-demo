import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import Monograma from './secciones/Monograma.jsx'
import './Portada.css'

// Portada simple (Estándar): papel blanco con acuarela salvia, ramos en dos esquinas, el monograma en arco, "Querido invitado",
// el sobre cerrado y "Tocá para abrir". Se funde (600 ms) al tocar, con Enter, Espacio o deslizando.
// Las portadas animadas de Premium y Pro se hacen en las tareas siguientes: hasta entonces usan esta.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const iniciales = evento.iniciales ?? [a?.[0], b?.[0]]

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
      className={`sp-portada${abriendo ? ' sp-portada--fundido' : ''}`}
      style={{ '--sp-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {assets.acuarelaSalvia && <img className="sp-portada__acuarela" src={assets.acuarelaSalvia} alt="" aria-hidden="true" />}
      {assets.ramoEsquinaSup && <img className="sp-portada__ramo sp-portada__ramo--sup" src={assets.ramoEsquinaSup} alt="" aria-hidden="true" width="640" height="931" />}
      {assets.ramoEsquinaInf && <img className="sp-portada__ramo sp-portada__ramo--inf" src={assets.ramoEsquinaInf} alt="" aria-hidden="true" width="620" height="898" />}
      <span className="sp-portada__centro">
        <Monograma iniciales={iniciales} clase="sp-monograma--portada" />
        <span className="sp-portada__querido">{textos.querido}</span>
        <span className="sp-portada__texto">{textos.invitacionEspecial}</span>
        {assets.sobreCerrado && (
          <span className="sp-portada__sobre" aria-hidden="true">
            {assets.sobreCerradoSombra && <img className="sp-portada__sombra" src={assets.sobreCerradoSombra} alt="" width="840" height="623" />}
            <img className="sp-portada__sobre-img" src={assets.sobreCerrado} alt="" width="760" height="543" decoding="async" />
          </span>
        )}
        <span className="sp-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
