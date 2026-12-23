import Adorno from './Adorno.jsx'
import { IconoBalanza, IconoBurbuja, IconoCuchara, IconoNotas, IconoOsito } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// Ícono de cada dato de "Todo sobre mí" según su etiqueta (el primero que coincide); si ninguno, el osito
const DATOS = [
  [/peso|naci/i, IconoBalanza],
  [/palabra|dije|habl/i, IconoBurbuja],
  [/comida|com[ií]|sabor/i, IconoCuchara],
]
const iconoDato = (etiqueta) => DATOS.find(([re]) => re.test(etiqueta))?.[1] ?? IconoOsito

// "Todo sobre mí": la foto en forma de arco con borde de perlas (CSS) y los datos de evento.todoSobreMi en tarjetitas crema con
// un ícono cada una. Con funciones.enlaces, debajo va la playlist ("Las canciones de Emma") con el botón para sumar canciones.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  return (
    <Seccion funciones={funciones} clase="nc-historia" id="nc-historia">
      <Adorno recorte="corazon" assets={assets} clase="nc-adorno--der" ancho={17} />
      <h2 className="nc-titulo">{textos.historia}</h2>
      {assets.fotoCumpleanera && (
        <div className="nc-foto" data-aparece>
          <img src={assets.fotoCumpleanera} alt={`${nombre}, la cumpleañera`} width="800" height="1001" loading="lazy" decoding="async" />
        </div>
      )}
      {evento.todoSobreMi?.length > 0 && (
        <ul className="nc-datos">
          {evento.todoSobreMi.map(({ etiqueta, valor }, i) => {
            const Icono = iconoDato(etiqueta)
            return (
              <li key={etiqueta} className="nc-dato-sobre-mi" data-aparece style={{ '--nc-turno': i }}>
                <Icono className="nc-icono--dato" />
                <span className="nc-etiqueta">{etiqueta}</span>
                <span className="nc-valor">{valor}</span>
              </li>
            )
          })}
        </ul>
      )}
      {funciones?.enlaces && evento.playlist && (
        <div className="nc-playlist" data-aparece>
          <IconoNotas className="nc-icono--grande" />
          <h3 className="nc-playlist__titulo">{textos.playlist.replace('{nombre}', nombre)}</h3>
          <p className="nc-texto">{textos.playlistTexto}</p>
          <a className="nc-boton nc-boton--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
