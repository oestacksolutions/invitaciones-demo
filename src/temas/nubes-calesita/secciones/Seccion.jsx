import Filete from './Filete.jsx'

// Envoltura de las secciones: separadas por un filete fino con corazoncito dorado (salvo la primera de la invitación).
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, divisor = true, children }) {
  return (
    <Etiqueta className={`nc-s ${clase}`.trim()} id={id}>
      {divisor && <Filete clase="nc-filete--seccion" />}
      {children}
    </Etiqueta>
  )
}
