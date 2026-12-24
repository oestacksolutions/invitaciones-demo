import { Fragment } from 'react'
import { useInvitado } from '../../../logica/useInvitado.js'
import Encabezado from './Encabezado.jsx'
import { Corazon, Corona } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// Tapa (el mismo encabezado de la portada: título, polaroids con washi, sello, ramo, textos, fecha y fila de datos) y, debajo,
// "Una pequeña princesa": un recuadro con mancha de acuarela rosa de fondo, el título con una coronita dorada y el texto
// (evento.princesa, editable; sin él, los de tema.textos).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const princesa = evento.princesa ?? {}
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal)
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto
  return (
    <Fragment>
      <section className="ra-tapa" id="ra-inicio">
        <Encabezado evento={evento} tema={tema} saludo={personal && invitado ? textos.hola.replace('{nombre}', invitado.nombre) : undefined} />
      </section>
      <Seccion funciones={funciones} clase="ra-bienvenida" id="ra-bienvenida">
        <div className="ra-caja" data-aparece>
          {assets.manchaRosa && <span className="ra-caja__mancha" style={{ backgroundImage: `url(${assets.manchaRosa})` }} aria-hidden="true" />}
          <h2 className="ra-titulo ra-titulo--caja">
            <span className="ra-titulo__texto">{princesa.titulo ?? textos.princesa}</span>
            <Corona className="ra-titulo__corona" />
          </h2>
          <p className="ra-texto">{princesa.texto ?? evento.fraseBienvenida ?? textos.princesaTexto}</p>
          <Corazon className="ra-caja__corazon" />
        </div>
        {personal && (
          <div className="ra-pases" data-aparece>
            <span className="ra-solo-lector">{textos.pasesReservados}</span>
            <b className="ra-sello-redondo__num">{cupo}</b>
            <span className="ra-pases__etiqueta">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
          </div>
        )}
      </Seccion>
    </Fragment>
  )
}
