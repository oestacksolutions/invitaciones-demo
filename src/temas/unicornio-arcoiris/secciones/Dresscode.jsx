import { Sueltos } from './Adorno.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": el texto (evento.dressCode.descripcion, editable) y los 5 círculos de papel de la paleta de la fiesta con su nombre
// debajo. Sin íconos. Adorno: estrellas sueltas.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="ua-dresscode" id="ua-dresscode">
      <Sueltos piezas={[['estrella2', 7], ['estrella6', 5], ['estrella10', 4]]} assets={assets} clase="ua-sueltos--izq" />
      <h2 className="ua-titulo">{textos.vestimenta}</h2>
      <p className="ua-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      <ul className="ua-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="ua-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="ua-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
