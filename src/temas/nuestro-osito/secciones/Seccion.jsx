// Envoltura de las secciones: una caja blanca de ancho completo, centrada, sin divisores (la separación la da el aire). Estándar no tiene
// animaciones; Premium y Pro las suman acá (como en "fotos-letras", con `funciones.animaciones`).
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, children }) {
  return (
    <Etiqueta className={['os-s', clase].filter(Boolean).join(' ')} id={id}>
      {children}
    </Etiqueta>
  )
}
