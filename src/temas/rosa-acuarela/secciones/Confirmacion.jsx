import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import { IconoInstagram, IconoWhatsapp } from './Iconos.jsx'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "Confirmá tu asistencia": una franja con mancha de acuarela rosa, "antes del [fecha]" y los dos botones de WhatsApp ("¡VOY!" relleno y
// "NO PODEMOS IR" con borde). Después, el pie (ancla "Contacto"): "SEGUINOS PARA NOVEDADES" con dos botones redondos (Instagram, con el
// enlace de evento.instagram, y WhatsApp) e "Invitación hecha por OESTACK".
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const confirmar = linkWhatsapp(`¡Hola! Confirmo que vamos al cumple de ${nombre} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder ir al cumple de ${nombre}.`)

  return (
    <>
      <Seccion funciones={funciones} clase="ra-confirmacion" id="ra-confirmacion">
        {assets.manchaRosa && <span className="ra-franja ra-franja--rosa" style={{ backgroundImage: `url(${assets.manchaRosa})` }} aria-hidden="true" data-aparece />}
        <Adorno recorte="ramasPar" assets={assets} clase="ra-adorno--centro" ancho={34} sombra={false} />
        <Titulo assets={assets} lado="ninguno">
          {textos.confirmacion}
        </Titulo>
        {funciones?.formulario ? (
          <>
            <FormularioRsvp evento={evento} tema={tema} />
            <p className="ra-facil">{textos.teLoHicimosFacil}</p>
          </>
        ) : (
          <>
            <p className="ra-texto">{textos.antesDel.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
            <div className="ra-botones">
              <a className="ra-boton" href={confirmar} {...externo}>
                {textos.confirmar}
              </a>
              <a className="ra-boton ra-boton--borde" href={rechazar} {...externo}>
                {textos.noPodemos}
              </a>
            </div>
          </>
        )}
      </Seccion>
      <Seccion como="footer" funciones={funciones} clase="ra-pie" id="ra-contacto">
        <p className="ra-pie__seguinos">{textos.seguinos}</p>
        <div className="ra-redes">
          <a className="ra-red" href={evento.instagram ?? 'https://www.instagram.com/'} {...externo} aria-label="Instagram (se abre en una pestaña nueva)">
            <IconoInstagram />
          </a>
          <a className="ra-red" href={linkWhatsapp()} {...externo} aria-label="WhatsApp (se abre en una pestaña nueva)">
            <IconoWhatsapp />
          </a>
        </div>
        <p className="ra-pie__marca">{textos.pie}</p>
      </Seccion>
    </>
  )
}
