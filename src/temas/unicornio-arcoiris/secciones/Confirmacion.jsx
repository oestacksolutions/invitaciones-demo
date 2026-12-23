import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno, { Recorte } from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Venís a jugar?": "Confirmá antes del [fecha]" y los dos botones de WhatsApp (con funciones.formulario, el formulario de Pro); la nube grande asoma de un costado.
// Después, el pie: el arcoíris chico y "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="ua-confirmacion" id="ua-confirmacion">
        <Adorno recorte="nubeGrande" assets={assets} clase="ua-adorno--der" ancho={44} />
        <h2 className="ua-titulo">{textos.confirmacion}</h2>
        {!funciones?.formulario && <p className="ua-texto">{textos.confirmaAntes.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>}
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <div className="ua-botones">
            <a className="ua-boton" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="ua-boton ua-boton--borde" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
        )}
      </Seccion>
      <Seccion funciones={funciones} como="footer" clase="ua-pie">
        <span className="ua-pie__arcoiris" aria-hidden="true">
          <Recorte recorte="arcoiris" assets={assets} diferida />
        </span>
        <p>{textos.pie}</p>
      </Seccion>
    </>
  )
}
