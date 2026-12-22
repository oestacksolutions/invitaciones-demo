import { useInvitado } from '../../../logica/useInvitado.js'
import IconoAnimado from './IconoAnimado.jsx'
import { IconoPase } from './IconosLinea.jsx'
import Seccion from './Seccion.jsx'

// Pases reservados (Pro): tarjeta blanca con borde fino salvia y el cupo del invitado en un círculo fino; sin código, el valor por defecto del tema
export default function Pases({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const { textos } = tema
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto

  return (
    <Seccion clase="sp-pases" id="sp-pases" funciones={funciones}>
      <div className="sp-pases__tarjeta" data-aparece>
        <IconoAnimado icono={IconoPase} funciones={funciones} />
        <h2 className="sp-pases__texto">{textos.pasesReservados}</h2>
        <p className="sp-pases__cupo" data-aparece>
          <b className="sp-pases__num">{cupo}</b>
        </p>
        <p className="sp-pases__lugares">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</p>
      </div>
    </Seccion>
  )
}
