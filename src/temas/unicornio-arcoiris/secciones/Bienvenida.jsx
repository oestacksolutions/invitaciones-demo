import { Fragment } from 'react'
import Adorno from './Adorno.jsx'
import Cabecera from './Cabecera.jsx'
import Escena from './Escena.jsx'
import FilaDatos from './FilaDatos.jsx'
import Filete from './Filete.jsx'
import Marco from './Marco.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la misma composición que la portada, con el texto "¡Nos encantaría compartir este día tan especial con vos!", un divisor,
// la fila de datos y "¡Nos vemos!") y, debajo, el mensaje de los papás.
// Editables: evento.fraseBienvenida (texto), evento.anfitriones (firma, lista de nombres) y la frase de la tapa (evento.apodo / evento.fraseTapa).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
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
        <p className="ua-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        {papas && <p className="ua-firma">{textos.deParteDe.replace('{anfitriones}', papas)}</p>}
      </Seccion>
    </Fragment>
  )
}
