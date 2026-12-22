import Adorno from './Adorno.jsx'
import Collage from './Collage.jsx'
import Pases from './Pases.jsx'
import Seccion from './Seccion.jsx'

// Tapa (collage) y, debajo, la frase o el versículo en una cajita salvia oscuro con el ramillete en la esquina.
// Editables: evento.versiculo (texto) y evento.versiculoCita (de dónde es).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <>
      <section className="sp-tapa" id="sp-tapa">
        <Collage evento={evento} tema={tema} />
      </section>
      <Seccion clase="sp-bienvenida" id="sp-bienvenida" funciones={funciones}>
        <div className="sp-caja sp-caja--frase" data-aparece>
          <Adorno recorte="ramillete" assets={assets} clase="sp-adorno--ramillete-sup" />
          <p className="sp-frase">{evento.versiculo ?? textos.versiculo}</p>
          <p className="sp-cita">{evento.versiculoCita ?? textos.versiculoCita}</p>
        </div>
      </Seccion>
      {funciones?.invitadoPersonal && <Pases evento={evento} tema={tema} funciones={funciones} />}
    </>
  )
}
