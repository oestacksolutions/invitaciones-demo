import './Portada.css'

// Portada: pendiente (Tarea 0: solo la base). Plan en composicion.js: Estándar (fundido), Premium "Se pegan las fotos",
// Pro "Un sobre con tu nombre". Por ahora, un botón simple que abre la invitación.
export default function Portada({ evento, tema, onAbierta }) {
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', evento.nombres.join(' y '))
  return (
    <button type="button" className="ra-portada" aria-label={etiqueta} onClick={() => onAbierta?.()}>
      <span>{tema.textos.tocar}</span>
    </button>
  )
}
