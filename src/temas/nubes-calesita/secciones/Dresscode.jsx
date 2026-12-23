import Adorno from './Adorno.jsx'
import { IconoRemera, IconoZapatilla } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": el texto (evento.dressCode.descripcion, editable) y los 3 círculos de la paleta de la fiesta con su nombre debajo. Sin íconos.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="nc-dresscode" id="nc-dresscode">
      <Adorno recorte="estrellaFugaz" assets={assets} clase="nc-adorno--izq" ancho={22} />
      <h2 className="nc-titulo">{textos.vestimenta}</h2>
      {funciones?.iconosDressCode ? (
        <div className="nc-vestir">
          <IconoZapatilla className="nc-icono--grande" />
          <p className="nc-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          <IconoRemera className="nc-icono--grande" />
        </div>
      ) : (
        <p className="nc-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      )}
      <ul className="nc-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }, i) => (
          <li key={variable} data-aparece style={{ '--nc-turno': i }}>
            <span className="nc-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="nc-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
