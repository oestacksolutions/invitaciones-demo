import { fechaCorta } from '../../../logica/fechas.js'
import Adorno from './Adorno.jsx'
import Cabecera from './Cabecera.jsx'
import Escena from './Escena.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la misma escena y el mismo bloque central que la portada, con la fecha entre líneas punteadas y un corazón abajo) y,
// debajo, el mensaje de los papás. Editables: evento.fraseBienvenida (texto) y evento.anfitriones (firma, lista de nombres).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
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
        <p className="nc-texto">{evento.fraseBienvenida ?? textos.bienvenidaTexto}</p>
        {papas && <p className="nc-firma">{textos.deParteDe.replace('{anfitriones}', papas)}</p>}
      </Seccion>
    </>
  )
}
