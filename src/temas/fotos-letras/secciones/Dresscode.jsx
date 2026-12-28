import { IconoVestido, IconoZapatitos } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y tres círculos (rosa, crema y bordó) con su nombre.
// Con funciones.iconosDressCode (Premium y Pro): un vestido y unos zapatitos de línea fina a los costados del texto. Con
// funciones.animaciones los círculos aparecen de a uno, con un pop.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="fl-dresscode" id="fl-dresscode">
      <h2 className="fl-titulo">{textos.vestimenta}</h2>
      {funciones?.iconosDressCode ? (
        <div className="fl-vestir">
          <IconoVestido className="fl-icono--grande" />
          <p className="fl-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          <IconoZapatitos className="fl-icono--grande" />
        </div>
      ) : (
        <p className="fl-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      )}
      <ul className="fl-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable} data-aparece>
            <span className="fl-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="fl-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
