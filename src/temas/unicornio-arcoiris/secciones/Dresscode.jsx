import { Sueltos } from './Adorno.jsx'
import { IconoVincha, IconoZapatilla } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": el texto (evento.dressCode.descripcion, editable) y los 5 círculos de papel de la paleta de la fiesta con su nombre
// debajo. Sin íconos. Adorno: estrellas sueltas.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="ua-dresscode" id="ua-dresscode">
      <Sueltos piezas={[['estrella2', 7], ['estrella6', 5], ['estrella10', 4]]} assets={assets} clase="ua-sueltos--izq" />
      <h2 className="ua-titulo">{textos.vestimenta}</h2>
      {funciones?.iconosDressCode ? (
        <div className="ua-vestir">
          <IconoZapatilla className="ua-icono ua-icono--grande" />
          <p className="ua-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          <IconoVincha className="ua-icono ua-icono--grande" />
        </div>
      ) : (
        <p className="ua-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      )}
      <ul className="ua-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }, i) => (
          <li key={variable} data-aparece style={{ '--ua-turno': i }}>
            <span className="ua-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="ua-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
