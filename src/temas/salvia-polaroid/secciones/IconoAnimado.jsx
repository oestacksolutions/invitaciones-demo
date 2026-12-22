// Ícono de línea fina de Pro: se dibuja al entrar y después late muy suave (solo con funciones.iconosAnimados; estilos en pro.css)
export default function IconoAnimado({ icono: Icono, funciones, claro = false }) {
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <div className={`sp-pro-icono${animado ? ' sp-latido' : ''}${claro ? ' sp-pro-icono--claro' : ''}`} data-aparece aria-hidden="true">
      <Icono className={claro ? 'sp-icono--claro' : ''} />
    </div>
  )
}
