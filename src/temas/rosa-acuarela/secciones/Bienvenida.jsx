import { Fragment } from 'react'
import Encabezado from './Encabezado.jsx'
import { Corazon, Corona } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// Tapa (el mismo encabezado de la portada: título, polaroids con washi, sello, ramo, textos, fecha y fila de datos) y, debajo,
// "Una pequeña princesa": un recuadro con mancha de acuarela rosa de fondo, el título con una coronita dorada y el texto
// (evento.princesa, editable; sin él, los de tema.textos).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const princesa = evento.princesa ?? {}
  return (
    <Fragment>
      <section className="ra-tapa" id="ra-inicio">
        <Encabezado evento={evento} tema={tema} />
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
      </Seccion>
    </Fragment>
  )
}
