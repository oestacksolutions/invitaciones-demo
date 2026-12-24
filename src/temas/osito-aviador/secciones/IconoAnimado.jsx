// Ícono de línea fina de Pro: se dibuja al entrar y después late muy suave (solo con funciones.iconosAnimados; estilos en pro.css)
export default function IconoAnimado({ icono: Icono, funciones, clase = '' }) {
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <span className={`oa-pro-icono${animado ? ' oa-latido' : ''} ${clase}`} data-aparece aria-hidden="true">
      <Icono className="oa-icono--pro" />
    </span>
  )
}
