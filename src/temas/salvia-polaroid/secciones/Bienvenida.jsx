import Adorno from './Adorno.jsx'
import Collage from './Collage.jsx'

// Tapa (collage) y, debajo, la frase o el versículo en una cajita salvia oscuro con el ramillete en la esquina.
// Editables: evento.versiculo (texto) y evento.versiculoCita (de dónde es).
export default function Bienvenida({ evento, tema }) {
  const { textos, assets } = tema
  return (
    <>
      <section className="sp-tapa" id="sp-tapa">
        <Collage evento={evento} tema={tema} />
      </section>
      <section className="sp-s sp-bienvenida" id="sp-bienvenida">
        <div className="sp-caja sp-caja--frase">
          <Adorno recorte="ramillete" assets={assets} clase="sp-adorno--ramillete-sup" />
          <p className="sp-frase">{evento.versiculo ?? textos.versiculo}</p>
          <p className="sp-cita">{evento.versiculoCita ?? textos.versiculoCita}</p>
        </div>
      </section>
    </>
  )
}
