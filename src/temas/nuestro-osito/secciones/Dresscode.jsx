import Seccion from './Seccion.jsx'

// "¿Cómo venir?": "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y tres círculos (beige, camel y crema) con su nombre.
// Sin íconos (los suma Premium).
export default function Dresscode({ evento, tema }) {
  const { textos, paletaDressCode } = tema
  return (
    <Seccion clase="os-dresscode" id="os-dresscode">
      <h2 className="os-titulo-seccion">{textos.vestimenta}</h2>
      <p className="os-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      <ul className="os-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="os-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="os-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
