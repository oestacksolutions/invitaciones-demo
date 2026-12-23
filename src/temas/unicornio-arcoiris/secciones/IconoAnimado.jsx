// Ícono de línea fina de Pro: se dibuja al entrar y después late muy suave (solo con funciones.iconosAnimados; estilos en pro.css)
export default function IconoAnimado({ icono: Icono, funciones, clase = '' }) {
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <span className={`ua-pro-icono${animado ? ' ua-latido' : ''} ${clase}`} data-aparece aria-hidden="true">
      <Icono className="ua-icono--pro" />
    </span>
  )
}
