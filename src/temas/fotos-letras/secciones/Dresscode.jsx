import Seccion from './Seccion.jsx'

// "¿Cómo venir?": "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y tres círculos (rosa, crema y bordó) con su nombre.
// Sin íconos.
export default function Dresscode({ evento, tema }) {
  const { textos, paletaDressCode } = tema
  return (
    <Seccion clase="fl-dresscode" id="fl-dresscode">
      <h2 className="fl-titulo">{textos.vestimenta}</h2>
      <p className="fl-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      <ul className="fl-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="fl-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="fl-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
