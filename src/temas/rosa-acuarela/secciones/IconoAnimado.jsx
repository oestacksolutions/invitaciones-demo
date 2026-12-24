// Ícono de línea fina de Pro: con funciones.iconosAnimados se dibuja al entrar y después late muy suave (estilos en pro.css).
// Sin esa función (o con prefers-reduced-motion) queda quieto y completo. Decorativo: aria-hidden.
export default function IconoAnimado({ icono: Icono, funciones, clase = '' }) {
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <span className={`ra-pro-icono${animado ? ' ra-latido' : ''} ${clase}`.trim()} data-aparece aria-hidden="true">
      <Icono className="ra-icono--pro" />
    </span>
  )
}
