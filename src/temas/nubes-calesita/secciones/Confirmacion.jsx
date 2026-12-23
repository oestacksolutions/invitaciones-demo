import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno, { Recorte } from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Venís a jugar?": "Confirmá antes del [fecha]" y los dos botones de WhatsApp (con funciones.formulario, el formulario de Pro); la nube rosa asoma de un costado.
// Después, el pie: la calesita chica y "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="nc-confirmacion" id="nc-confirmacion">
        <Adorno recorte="nubeRosa" assets={assets} clase="nc-adorno--der" ancho={34} />
        <h2 className="nc-titulo">{textos.confirmacion}</h2>
        {!funciones?.formulario && <p className="nc-texto">{textos.confirmaAntes.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>}
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <div className="nc-botones">
            <a className="nc-boton" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="nc-boton nc-boton--borde" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
        )}
      </Seccion>
      <Seccion funciones={funciones} como="footer" clase="nc-pie">
        <span className="nc-pie__calesita" aria-hidden="true">
          <Recorte recorte="calesita" assets={assets} diferida />
        </span>
        <p>{textos.pie}</p>
      </Seccion>
    </>
  )
}
