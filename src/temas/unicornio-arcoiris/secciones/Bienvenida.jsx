import { Fragment } from 'react'
import { useInvitado } from '../../../logica/useInvitado.js'
import Adorno from './Adorno.jsx'
import Cabecera from './Cabecera.jsx'
import Escena from './Escena.jsx'
import FilaDatos from './FilaDatos.jsx'
import Filete from './Filete.jsx'
import Marco from './Marco.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la misma composición que la portada, con el texto "¡Nos encantaría compartir este día tan especial con vos!", un divisor,
// la fila de datos y "¡Nos vemos!") y, debajo, el mensaje de los papás.
// Pro (funciones.invitadoPersonal): con ?i=CODIGO, "¡Hola, {nombre}!" arriba del texto y "Pases": una tarjetita pastel con los lugares del
// invitado (sin código, sin saludo y con el valor por defecto del tema).
// Editables: evento.fraseBienvenida (texto), evento.anfitriones (firma, lista de nombres) y la frase de la tapa (evento.apodo / evento.fraseTapa).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal)
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto
  const papas = (evento.anfitriones ?? []).join(' y ')
  return (
    <Fragment>
      <section className="ua-tapa" id="ua-tapa">
        <Marco />
        <div className="ua-tapa__contenido">
          <Cabecera evento={evento} tema={tema} />
          <Escena evento={evento} tema={tema} />
          <p className="ua-tapa__texto">{textos.tapaTexto}</p>
          <Filete clase="ua-filete--cabecera" />
          <FilaDatos evento={evento} tema={tema} />
          <Filete clase="ua-filete--cabecera" />
          <p className="ua-tapa__nosvemos">{textos.nosVemos}</p>
        </div>
      </section>
      <Seccion funciones={funciones} clase="ua-bienvenida" id="ua-bienvenida" divisor={false}>
        <Adorno recorte="nubeChica" assets={assets} clase="ua-adorno--izq" ancho={30} />
        <h2 className="ua-solo-lector">{textos.bienvenida.replace('{nombre}', evento.nombres[0]).replace('{edad}', evento.edad)}</h2>
        {personal && invitado && <p className="ua-hola">{textos.hola.replace('{nombre}', invitado.nombre)}</p>}
        <p className="ua-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        {papas && <p className="ua-firma">{textos.deParteDe.replace('{anfitriones}', papas)}</p>}
        {personal && (
          <div className="ua-tarjeta ua-tarjeta--lila ua-pases" data-aparece>
            <span className="ua-solo-lector">{textos.pasesReservados}</span>
            <span className="ua-tarjeta__numero">
              <b className="ua-pases__num">{cupo}</b>
            </span>
            <span className="ua-tarjeta__etiqueta">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
          </div>
        )}
      </Seccion>
    </Fragment>
  )
}
