// Envoltura de las secciones: una caja blanca de ancho completo, centrada, sin divisores (la separación la da el aire). Estándar no
// anima nada. Las clases llevan el prefijo fl- (estilos en secciones/base.css).
export default function Seccion({ como: Etiqueta = 'section', clase = '', id, children }) {
  return (
    <Etiqueta className={['fl-s', clase].filter(Boolean).join(' ')} id={id}>
      {children}
    </Etiqueta>
  )
}
