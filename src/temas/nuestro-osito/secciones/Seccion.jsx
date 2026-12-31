import { useEffect, useRef, useState } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'

// Envoltura de las secciones: una caja blanca de ancho completo, centrada, sin divisores (la separación la da el aire). Con
// funciones.animaciones (Premium y Pro) se animan los bloques marcados con data-aparece (fade + leve subida; estilos en premium.css);
// sin esa función el marcado y el aspecto son los de Estándar. useAparecer se activa recién cuando la sección llega a la pantalla y la
// portada ya se abrió (la invitación está inert hasta entonces): si no, su plazo de seguridad correría desde que carga la página.
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, funciones, children }) {
  const raiz = useRef(null)
  const [cerca, setCerca] = useState(false)
  const animar = Boolean(funciones?.animaciones)

  useEffect(() => {
    if (!animar || typeof IntersectionObserver === 'undefined') return undefined
    const el = raiz.current
    let visible = false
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
    <Etiqueta className={['os-s', clase, animar && 'os-anima'].filter(Boolean).join(' ')} id={id} ref={raiz}>
      {children}
    </Etiqueta>
  )
}
