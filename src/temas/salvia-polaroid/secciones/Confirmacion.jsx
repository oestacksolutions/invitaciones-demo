import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno from './Adorno.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Monograma from './Monograma.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Confirmación: cajita salvia oscuro con los dos botones de WhatsApp y el ramo-pie apoyado sobre su borde de abajo; y el pie
export default function Confirmacion({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)
  const iniciales = evento.iniciales ?? [a?.[0], b?.[0]]

  return (
    <>
      <Seccion clase="sp-confirmacion" id="sp-confirmacion" funciones={funciones}>
        <div className="sp-caja sp-caja--confirmacion" data-aparece>
          <h2 className="sp-titulo-claro">{textos.confirmacion}</h2>
          {funciones?.formulario ? (
            <div className="sp-tarjeta-blanca sp-confirmacion__form">
              <FormularioRsvp evento={evento} tema={tema} />
            </div>
          ) : (
            <>
              <p className="sp-texto-claro">{textos.antesDel.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
              <div className="sp-botones">
                <a className="sp-boton sp-boton--lleno" href={confirmar} {...externo}>
                  {textos.confirmar}
                </a>
                <a className="sp-boton" href={rechazar} {...externo}>
                  {textos.noPodemos}
                </a>
              </div>
            </>
          )}
          <Adorno recorte="ramoPie" assets={assets} clase="sp-adorno--pie" />
        </div>
      </Seccion>
      <Seccion como="footer" base="sp-pie" funciones={funciones}>
        <Monograma iniciales={iniciales} clase="sp-monograma--chico" />
        <p>{textos.pie}</p>
      </Seccion>
    </>
  )
}
