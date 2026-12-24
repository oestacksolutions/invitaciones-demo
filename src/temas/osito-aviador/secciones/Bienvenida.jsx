import { Fragment } from 'react'
import { fechaDiaMes } from '../../../logica/fechas.js'
import Adorno, { Sueltos } from './Adorno.jsx'
import Cabecera from './Cabecera.jsx'
import Escena from './Escena.jsx'
import Filete from './Filete.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

// Tapa (la misma composición que la portada, sin "Tocá para abrir" y con un divisor fino abajo) y, debajo, "¡Queridos amigos!":
// el texto en primera persona del cumpleañero (evento.fraseBienvenida, editable) y la fecha y la hora destacadas.
// Editable: evento.fraseBienvenida.
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Fragment>
      <section className="oa-tapa" id="oa-tapa">
        <Escena tema={tema} />
        <Cabecera evento={evento} tema={tema} />
        <Filete clase="oa-filete--tapa" />
      </section>
      <Seccion funciones={funciones} clase="oa-bienvenida" id="oa-bienvenida" divisor={false}>
        <Adorno recorte="ositoAvion" assets={assets} clase="oa-adorno--izq" ancho={34} />
        <h2 className="oa-titulo">{textos.queridos}</h2>
        <p className="oa-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        <p className="oa-fecha">{fechaDiaMes(evento.fecha)}</p>
        <p className="oa-hora">{textos.aLas.replace('{hora}', horaCorta(evento.recepcion.hora))}</p>
        <Sueltos piezas={[['estrella3', 6], ['estrella7', 4.5]]} assets={assets} clase="oa-sueltos--pie" />
      </Seccion>
    </Fragment>
  )
}
