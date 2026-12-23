import { fraseDeTapa, partirFraseTapa } from '../composicion.js'
import Filete from './Filete.jsx'

// Encabezado de la portada y la tapa: "¡TE INVITAMOS / AL CUMPLE" en Prata (mayúsculas espaciadas), la frase destacada
// ("de nuestra princesa!") en Dancing Script frambuesa y un divisor fino con corazoncito. La frase sale de fraseDeTapa(evento, textos)
// (evento.apodo cambia "princesa"; evento.fraseTapa cambia la frase entera).
export default function Cabecera({ evento, tema }) {
  const frase = fraseDeTapa(evento, tema.textos)
  const { arriba, destacada } = partirFraseTapa(frase)
  return (
    <header className="ua-cabecera">
      <h1 className="ua-cabecera__frase">
        {arriba.map((linea, i) => (
          <span key={linea} className={`ua-cabecera__prata ua-cabecera__prata--${i ? 'chica' : 'grande'}`}>
            {linea}
          </span>
        ))}
        <span className="ua-cabecera__destacada">{destacada}</span>
      </h1>
      <Filete clase="ua-filete--cabecera" />
    </header>
  )
}
