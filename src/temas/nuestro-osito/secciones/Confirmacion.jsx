import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "Confirmale a Sara" en Alex Brush, "antes del [fecha]" y los dos botones de WhatsApp ("¡VOY!" relleno y "NO PODEMOS IR" con borde).
// Pro (funciones.formulario): el formulario de confirmación en lugar de los botones de WhatsApp.
// Después, el pie (ancla "Contacto"): el osito chico e "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const anfitrion = evento.anfitriones?.[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const conFormulario = Boolean(funciones?.formulario)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="os-confirmacion" id="os-confirmacion">
        <h2 className="os-titulo-seccion" data-aparece>{anfitrion ? textos.confirmaleA.replace('{anfitrion}', anfitrion) : textos.confirmacion}</h2>
        {!conFormulario && evento.fechaLimiteConfirmacion && <p className="os-texto" data-aparece>{textos.antesDel.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>}
        {conFormulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <div className="os-botones" data-aparece>
            <a className="os-boton" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="os-boton os-boton--borde" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
        )}
      </Seccion>
      <Seccion como="footer" funciones={funciones} clase="os-pie" id="os-contacto">
        {assets.osito && <img className="os-pie__osito" src={assets.osito} alt="" width="512" height="653" loading="lazy" decoding="async" />}
        <p className="os-pie__marca">{textos.pie}</p>
      </Seccion>
    </>
  )
}
