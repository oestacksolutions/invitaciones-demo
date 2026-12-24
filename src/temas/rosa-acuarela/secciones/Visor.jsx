import { useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useDialogoModal } from '../../../comun/useDialogoModal.js'
import { IconoCerrar, IconoFlecha } from './Iconos.jsx'

// Visor de la galería: <dialog> nativo (foco atrapado, Escape y fondo bloqueado). Las fotos van en un carril horizontal con scroll-snap:
// se desliza con el dedo, con las flechas del teclado o con los botones. "1 / 5" se anuncia a lectores de pantalla (aria-live).
export default function Visor({ fotos, textos, onCerrar, destino }) {
  const ref = useDialogoModal()
  const carril = useRef(null)
  const [actual, setActual] = useState(0)
  const total = fotos.length

  const ir = (i) => {
    const el = carril.current
    if (!el) return
    const n = Math.min(total - 1, Math.max(0, i))
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: n * el.clientWidth, behavior: reducido ? 'auto' : 'smooth' })
    setActual(n)
  }
  const alDeslizar = () => {
    const el = carril.current
    if (el && el.clientWidth) setActual(Math.round(el.scrollLeft / el.clientWidth))
  }
  const alTeclear = (e) => {
    if (e.key === 'ArrowRight') ir(actual + 1)
    else if (e.key === 'ArrowLeft') ir(actual - 1)
    else return
    e.preventDefault()
  }
  // el diálogo se cierra al tocar el fondo oscuro (fuera de la caja)
  const alTocarFondo = (e) => {
    if (e.target === ref.current) onCerrar()
  }

  const visor = (
    <dialog ref={ref} className="ra-visor" aria-label={textos.historia} onClose={onCerrar} onKeyDown={alTeclear} onClick={alTocarFondo}>
      <div className="ra-visor__caja">
        <button type="button" className="ra-visor__cerrar" onClick={onCerrar} aria-label={textos.cerrar}>
          <IconoCerrar />
        </button>
        <div className="ra-visor__carril" ref={carril} onScroll={alDeslizar} tabIndex={0} role="group" aria-roledescription="carrusel" aria-label={textos.historia}>
          {fotos.map((f, i) => (
            <figure key={f.src} className="ra-visor__foto" aria-roledescription="diapositiva" aria-label={`${i + 1} de ${total}`}>
              <img src={f.url} alt={f.alt ?? ''} decoding="async" />
              {f.texto && <figcaption>{f.texto}</figcaption>}
            </figure>
          ))}
        </div>
        <div className="ra-visor__pie">
          <button type="button" className="ra-visor__flecha" onClick={() => ir(actual - 1)} disabled={actual === 0} aria-label={textos.anterior}>
            <IconoFlecha lado="izq" />
          </button>
          <p className="ra-visor__contador" aria-live="polite">
            {actual + 1} / {total}
          </p>
          <button type="button" className="ra-visor__flecha" onClick={() => ir(actual + 1)} disabled={actual === total - 1} aria-label={textos.siguiente}>
            <IconoFlecha lado="der" />
          </button>
        </div>
      </div>
    </dialog>
  )
  // se monta en la raíz del tema (no dentro de la sección, que tiene contención de layout y movería el scroll al abrir)
  return destino ? createPortal(visor, destino) : visor
}
