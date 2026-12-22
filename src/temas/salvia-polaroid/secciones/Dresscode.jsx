import Manual from './Manual.jsx'
import Seccion from './Seccion.jsx'
import { SiluetaTraje, SiluetaVestido } from './Siluetas.jsx'

// Dress code: la cajita de la paleta con los 3 círculos y, al lado, una tarjetita más chica con el código ("Traje: formal").
// Premium (funciones.iconosDressCode): siluetas de traje y vestido a los costados y, debajo, el Manual del invitado.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, paletaDressCode } = tema
  const codigo = evento.dressCode?.codigo ?? textos.dressCodeCodigo
  const iconos = Boolean(funciones?.iconosDressCode)
  return (
    <Seccion clase="sp-dresscode" id="sp-dresscode" funciones={funciones}>
      <h2 className="sp-solo-lector">{textos.vestimenta}</h2>
      <div className="sp-paleta">
        <div className="sp-caja sp-caja--paleta" data-aparece>
          <h3 className="sp-titulo-claro">{textos.paleta}</h3>
          <ul className="sp-circulos">
            {paletaDressCode.map(({ variable, nombre }, i) => (
              <li key={variable} data-aparece style={{ '--sp-turno': i }}>
                <span className="sp-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
                <span className="sp-solo-lector">{nombre}</span>
              </li>
            ))}
          </ul>
          <p className="sp-texto-claro">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          {evento.dressCode?.nota && <p className="sp-nota">{evento.dressCode.nota}</p>}
        </div>
        <div className="sp-caja sp-caja--traje" data-aparece>
          <h3 className="sp-titulo-claro">{textos.traje}</h3>
          <p className="sp-traje__codigo">{codigo}</p>
        </div>
        {iconos && (
          <>
            <span className="sp-silueta sp-silueta--vestido" data-aparece aria-hidden="true">
              <SiluetaVestido />
            </span>
            <span className="sp-silueta sp-silueta--traje" data-aparece aria-hidden="true">
              <SiluetaTraje />
            </span>
          </>
        )}
      </div>
      {iconos && <Manual evento={evento} tema={tema} />}
    </Seccion>
  )
}
