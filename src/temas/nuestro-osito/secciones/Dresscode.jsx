import { IconoVestido, IconoZapatitos } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "¿Cómo venir?": "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y tres círculos (beige, camel y crema) con su nombre.
// Con funciones.iconosDressCode (Premium y Pro): un vestido y unos zapatitos de línea fina marrón a los costados del texto (Pro, funciones.iconosAnimados: se dibujan al entrar y laten suave).
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="os-dresscode" id="os-dresscode">
      <h2 className="os-titulo-seccion" data-aparece>{textos.vestimenta}</h2>
      {funciones?.iconosDressCode ? (
        <div className="os-vestir" data-aparece>
          {funciones.iconosAnimados ? <IconoAnimado icono={IconoVestido} funciones={funciones} clase="os-pro-icono--lado" /> : <IconoVestido className="os-icono--grande" />}
          <p className="os-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          {funciones.iconosAnimados ? <IconoAnimado icono={IconoZapatitos} funciones={funciones} clase="os-pro-icono--lado" /> : <IconoZapatitos className="os-icono--grande" />}
        </div>
      ) : (
        <p className="os-texto" data-aparece>
          {evento.dressCode?.descripcion ?? textos.dressCodeTexto}
        </p>
      )}
      <ul className="os-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable} data-aparece>
            <span className="os-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="os-paleta__nombre">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
