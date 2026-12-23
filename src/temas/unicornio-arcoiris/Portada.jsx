import './Portada.css'

// Portada: pendiente (Tarea 0: solo la base). Plan en composicion.js: Estándar (fundido), Premium "Se arma el arcoíris",
// Pro "Un globo para vos" con la etiqueta "Para {nombre}". Por ahora, un botón simple que abre la invitación.
export default function Portada({ evento, tema, onAbierta }) {
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', evento.nombres.join(' y '))
  return (
    <button type="button" className="ua-portada" aria-label={etiqueta} onClick={() => onAbierta?.()}>
      <span>{tema.textos.tocar}</span>
    </button>
  )
}
