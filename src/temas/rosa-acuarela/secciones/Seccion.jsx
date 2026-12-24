// Envoltura de las secciones: una caja de ancho completo, centrada, sin divisores (la separación la dan los recuadros y las manchas).
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, children }) {
  return (
    <Etiqueta className={['ra-s', clase].filter(Boolean).join(' ')} id={id}>
      {children}
    </Etiqueta>
  )
}
