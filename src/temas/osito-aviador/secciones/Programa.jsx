import Adorno from './Adorno.jsx'
import { iconoDe } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Detalles de la fiesta": el texto destacado (evento.programaTexto, editable) y la lista del programa (evento.programa): la hora en
// Cormorant, la actividad y un ícono de línea fina azul noche. La torta asoma de un costado.
export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const items = evento.programa ?? []
  return (
    <Seccion funciones={funciones} clase="oa-programa" id="oa-programa">
      <Adorno recorte="torta" assets={assets} clase="oa-adorno--der" ancho={26} />
      <h2 className="oa-titulo">{textos.programa}</h2>
      <p className="oa-destacado">{evento.programaTexto ?? textos.programaTexto}</p>
      <ol className="oa-lista">
        {items.map(({ hora, texto }, i) => {
          const Icono = iconoDe(texto)
          return (
            <li key={texto} className="oa-lista__item" data-aparece style={{ '--oa-turno': i }}>
              <Icono className="oa-icono oa-lista__icono" />
              <time className="oa-lista__hora">{hora}</time>
              <span className="oa-lista__actividad">{texto}</span>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
