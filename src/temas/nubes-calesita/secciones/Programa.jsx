import Adorno from './Adorno.jsx'
import { iconoDe } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Así va a ser la fiesta": línea de tiempo vertical punteada con puntitos dorados; cada ítem con la hora, la actividad en
// versalitas y un ícono de línea fina (evento.programa). La torta bordada asoma del costado.
export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Seccion funciones={funciones} clase="nc-programa" id="nc-programa">
      <Adorno recorte="torta" assets={assets} clase="nc-adorno--izq" ancho={24} />
      <h2 className="nc-titulo">{textos.programa}</h2>
      <ol className="nc-linea" data-aparece>
        {(evento.programa ?? []).map(({ hora, texto }, i) => {
          const Icono = iconoDe(texto)
          return (
            <li key={texto} data-aparece style={{ '--nc-turno': i }}>
              <span className="nc-linea__punto" aria-hidden="true" />
              <span className="nc-linea__texto">
                <time className="nc-linea__hora">{hora}</time>
                <span className="nc-linea__actividad">{texto}</span>
              </span>
              <Icono className="nc-linea__icono" />
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
