import Filete from './Filete.jsx'

// Bloque central de la portada y de la tapa: invitación, filete con corazón, nombre, "cumple" y la edad enorme.
// En eventos de una persona, evento.nombres tiene un solo elemento (sin "&").
export default function Cabecera({ evento, tema, children }) {
  const { textos } = tema
  return (
    <span className="nc-centro">
      <span className="nc-centro__invitacion">{textos.teInvito}</span>
      <Filete clase="nc-filete--chico" />
      <span className="nc-centro__nombre">{evento.nombres[0]}</span>
      <span className="nc-centro__cumple">{textos.cumpleVerbo}</span>
      <span className="nc-edad nc-centro__edad">{evento.edad}</span>
      {children}
    </span>
  )
}
