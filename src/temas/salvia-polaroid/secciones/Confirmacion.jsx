import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Adorno from './Adorno.jsx'
import Monograma from './Monograma.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Confirmación: cajita salvia oscuro con los dos botones de WhatsApp y el ramo-pie apoyado sobre su borde de abajo; y el pie
export default function Confirmacion({ evento, tema }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)
  const iniciales = evento.iniciales ?? [a?.[0], b?.[0]]

  return (
    <>
      <section className="sp-s sp-confirmacion" id="sp-confirmacion">
        <div className="sp-caja sp-caja--confirmacion">
          <h2 className="sp-titulo-claro">{textos.confirmacion}</h2>
          <p className="sp-texto-claro">{textos.antesDel.replace('{fecha}', fechaDiaMes(evento.fechaLimiteConfirmacion))}</p>
          <div className="sp-botones">
            <a className="sp-boton sp-boton--lleno" href={confirmar} {...externo}>
              {textos.confirmar}
            </a>
            <a className="sp-boton" href={rechazar} {...externo}>
              {textos.noPodemos}
            </a>
          </div>
          <Adorno recorte="ramoPie" assets={assets} clase="sp-adorno--pie" />
        </div>
      </section>
      <footer className="sp-pie">
        <Monograma iniciales={iniciales} clase="sp-monograma--chico" />
        <p>{textos.pie}</p>
      </footer>
    </>
  )
}
