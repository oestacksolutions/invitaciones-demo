import { useEffect, useRef, useState } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Filete from './Filete.jsx'

// Envoltura de las secciones: separadas por un filete fino con corazoncito dorado (salvo la primera de la invitación).
// Con funciones.animaciones (Premium y Pro) se animan los bloques marcados con data-aparece (estilos en secciones/premium.css).
// Sin esa función el marcado y el aspecto son los de Estándar.
// useAparecer se activa recién cuando la sección llega a la pantalla y la portada ya se abrió: si no, su plazo de seguridad
// correría desde que carga la página y todo se animaría antes de que alguien lo vea.
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, divisor = true, funciones, children }) {
  const raiz = useRef(null)
  const [cerca, setCerca] = useState(false)
  const animar = Boolean(funciones?.animaciones)

  useEffect(() => {
    if (!animar || typeof IntersectionObserver === 'undefined') return undefined
    const el = raiz.current
    let visible = false
    // mientras la portada está cerrada, la invitación está inert: las animaciones esperan a que se abra
    const intentar = () => {
      if (!visible || el.closest('[inert]')) return
      setCerca(true)
      limpiar()
    }
    const obs = new IntersectionObserver((entradas) => {
      visible = entradas.at(-1).isIntersecting
      intentar()
    })
    const bloqueo = el.closest('[inert]')
    const cambios = bloqueo ? new MutationObserver(intentar) : null
    const limpiar = () => {
      obs.disconnect()
      cambios?.disconnect()
    }
    obs.observe(el)
    cambios?.observe(bloqueo, { attributes: true, attributeFilter: ['inert'] })
    return limpiar
  }, [animar])

  useAparecer(raiz, animar && cerca)

  return (
    <Etiqueta className={['nc-s', clase, animar && 'nc-anima'].filter(Boolean).join(' ')} id={id} ref={raiz}>
      {divisor && <Filete clase="nc-filete--seccion" aparece />}
      {children}
    </Etiqueta>
  )
}
