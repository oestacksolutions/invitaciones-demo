import { fechaCorta } from '../../../logica/fechas.js'
import { useInvitado } from '../../../logica/useInvitado.js'
import Adorno from './Adorno.jsx'
import Cabecera from './Cabecera.jsx'
import Escena from './Escena.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la misma escena y el mismo bloque central que la portada, con la fecha entre líneas punteadas y un corazón abajo) y,
// debajo, el mensaje de los papás. Editables: evento.fraseBienvenida (texto) y evento.anfitriones (firma, lista de nombres).
// Pro (funciones.invitadoPersonal): con ?i=CODIGO, "¡Hola, {nombre}!" arriba del texto; y "Pases": una nube con los lugares del
// invitado (sin código, sin saludo y con el valor por defecto del tema).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal)
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto
  const papas = (evento.anfitriones ?? []).join(' y ')
  return (
    <>
      <section className="nc-tapa" id="nc-tapa">
        <Escena assets={assets} />
        <Cabecera evento={evento} tema={tema}>
          <span className="nc-fecha">
            <span className="nc-fecha__linea" />
            <span className="nc-fecha__texto">{fechaCorta(evento.fecha)}</span>
            <span className="nc-fecha__linea" />
          </span>
          {assets.corazon && (
            <span className="nc-tapa__corazon" aria-hidden="true">
              <img src={assets.corazon} alt="" width="380" height="356" decoding="async" />
            </span>
          )}
        </Cabecera>
      </section>
      <Seccion funciones={funciones} clase="nc-bienvenida" id="nc-bienvenida" divisor={false}>
        <Adorno recorte="nubeChica" assets={assets} clase="nc-adorno--izq" ancho={30} />
        <h2 className="nc-solo-lector">{textos.bienvenida.replace('{nombre}', evento.nombres[0]).replace('{edad}', evento.edad)}</h2>
        {personal && invitado && <p className="nc-hola">{textos.hola.replace('{nombre}', invitado.nombre)}</p>}
        <p className="nc-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        {papas && <p className="nc-firma">{textos.deParteDe.replace('{anfitriones}', papas)}</p>}
        {personal && (
          <div className="nc-pases nc-nube" data-aparece>
            <span className="nc-solo-lector">{textos.pasesReservados}</span>
            <span className="nc-nube__disco">
              <b className="nc-pases__num">{cupo}</b>
            </span>
            <span className="nc-nube__etiqueta">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
          </div>
        )}
      </Seccion>
    </>
  )
}
