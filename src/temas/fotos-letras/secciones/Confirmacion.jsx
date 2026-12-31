import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "Confirmale a Caro" en Dancing Script, "antes del [fecha]" y los dos botones de WhatsApp ("¡VOY!" relleno y "NO PODEMOS IR" con borde).
// Pro (funciones.formulario): el formulario de confirmación (FormularioRsvp.jsx) en lugar de los botones de WhatsApp.
// Después, el pie (ancla "Contacto"): la torta chica e "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const anfitrion = evento.anfitriones?.[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="fl-confirmacion" id="fl-confirmacion">
        <h2 className="fl-titulo">{anfitrion ? textos.confirmaleA.replace('{anfitrion}', anfitrion) : textos.confirmacion}</h2>
        {evento.fechaLimiteConfirmacion && !funciones?.formulario && <p className="fl-texto">{textos.antesDel.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>}
        {funciones?.formulario ? (
          <FormularioRsvp evento={evento} tema={tema} />
        ) : (
          <div className="fl-botones">
            <a className="fl-boton" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="fl-boton fl-boton--borde" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
        )}
      </Seccion>
      <Seccion como="footer" funciones={funciones} clase="fl-pie" id="fl-contacto">
        {assets.torta && <img className="fl-pie__torta" src={assets.torta} alt="" width="480" height="621" loading="lazy" decoding="async" />}
        <p className="fl-pie__marca">{textos.pie}</p>
      </Seccion>
    </>
  )
}
