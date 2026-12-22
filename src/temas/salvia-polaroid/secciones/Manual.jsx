import Adorno from './Adorno.jsx'
import { IconoCamara, IconoCelularNo, IconoReloj, IconoVestido } from './IconosLinea.jsx'

const ICONOS = { reloj: IconoReloj, vestido: IconoVestido, celular: IconoCelularNo, camara: IconoCamara }

// Manual del invitado (Premium, dentro de Dress code): tarjeta crema con el lacre arriba y 4 consejos, cada uno con su ícono.
// Editable: evento.manual = { titulo, consejos: [{ icono: 'reloj' | 'vestido' | 'celular' | 'camara', texto }] }
export default function Manual({ evento, tema }) {
  const { textos, assets } = tema
  const manual = evento.manual ?? textos.manual
  return (
    <div className="sp-manual" data-aparece>
      <Adorno recorte="lacreDorado" assets={assets} clase="sp-adorno--lacre-manual" />
      <h3 className="sp-manual__titulo">{manual.titulo ?? textos.manual.titulo}</h3>
      <ul className="sp-manual__lista">
        {(manual.consejos ?? textos.manual.consejos).map(({ icono, texto }, i) => {
          const Icono = ICONOS[icono] ?? IconoReloj
          return (
            <li key={texto} data-aparece style={{ '--sp-turno': i }}>
              <p>{texto}</p>
              <Icono className="sp-manual__icono" />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
