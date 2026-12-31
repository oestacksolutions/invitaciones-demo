import { useState } from 'react'
import PortadaPremium from './PortadaPremium.jsx'
import PortadaSimple from './PortadaSimple.jsx'

// Portada del tema. Estándar: "Sobre las hojas" (PortadaSimple.jsx), quieta. Premium (funciones.portadaAnimada): "El osito infla el globo"
// (PortadaPremium.jsx). Con prefers-reduced-motion, Premium usa la simple (fundido directo de 600 ms a la tapa). Pro suma la suya en su tarea.
export default function Portada(props) {
  const animada = Boolean(props.funciones?.portadaAnimada)
  const [conMovimiento] = useState(() => animada && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  return conMovimiento ? <PortadaPremium {...props} /> : <PortadaSimple {...props} />
}
