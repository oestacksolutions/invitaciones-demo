import Adorno from './Adorno.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": el texto (evento.dressCode.descripcion, editable) y los 3 círculos de acuarela de la paleta de la fiesta (celeste, beige y
// crema, con borde fino) con su nombre debajo. Sin íconos. Adorno: nube alargada.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="oa-dresscode" id="oa-dresscode">
      <Adorno recorte="nube3" assets={assets} clase="oa-adorno--izq" ancho={46} />
      <h2 className="oa-titulo">{textos.vestimenta}</h2>
      <p className="oa-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      <ul className="oa-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="oa-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="oa-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
