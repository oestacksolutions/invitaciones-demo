import Filete from './Filete.jsx'

// Envoltura de las secciones: separadas por el divisor de corazoncito (salvo la primera de la invitación).
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, divisor = true, children }) {
  return (
    <Etiqueta className={['ua-s', clase].filter(Boolean).join(' ')} id={id}>
      {divisor && <Filete clase="ua-filete--seccion" />}
      {children}
    </Etiqueta>
  )
}
