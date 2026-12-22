import Adorno from './Adorno.jsx'
import { iconoDe } from './IconosLinea.jsx'
import Seccion from './Seccion.jsx'

// "Nuestro día": cajita blanca con borde fino salvia y los horarios en lista (ícono, hora, línea punteada y actividad)
export default function Programa({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Seccion clase="sp-programa" id="sp-programa" funciones={funciones}>
      <div className="sp-programa__tarjeta" data-aparece>
        <Adorno recorte="ramillete" assets={assets} clase="sp-adorno--ramillete-prog" />
        <h2 className="sp-programa__titulo">{textos.programa}</h2>
        <ol className="sp-it">
          {(evento.programa ?? []).map(({ hora, texto }, i) => {
            const Icono = iconoDe(texto)
            return (
              <li key={texto} data-aparece style={{ '--sp-turno': i }}>
                <Icono className="sp-it__icono" />
                <time className="sp-it__hora">{hora}</time>
                <span className="sp-it__linea" aria-hidden="true" />
                <span className="sp-it__actividad">{texto}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </Seccion>
  )
}
