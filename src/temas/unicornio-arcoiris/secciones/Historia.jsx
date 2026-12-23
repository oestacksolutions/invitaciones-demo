import Adorno, { Recorte } from './Adorno.jsx'
import { IconoBalanza, IconoBurbuja, IconoCuchara, IconoNotas, IconoUnicornio } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// Ícono de cada dato de "Todo sobre mí" según su etiqueta (el primero que coincide); si ninguno, el unicornio
const DATOS = [
  [/peso|naci/i, IconoBalanza],
  [/palabra|dije|habl/i, IconoBurbuja],
  [/comida|com[ií]|sabor/i, IconoCuchara],
]
const iconoDato = (etiqueta) => DATOS.find(([re]) => re.test(etiqueta))?.[1] ?? IconoUnicornio
const PASTELES = ['rosa', 'celeste', 'lila', 'amarillo']

// "Todo sobre mí": la foto en un marco de papel con borde ondulado (como un sello) con estrellitas pegadas, y los datos de
// evento.todoSobreMi en tarjetitas de papel con un ícono chico sobre un círculo pastel. Con funciones.enlaces, debajo va la playlist
// ("Las canciones de Martina") con el botón para sumar canciones. Adorno: un ramillete de flores.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  return (
    <Seccion funciones={funciones} clase="ua-historia" id="ua-historia">
      <Adorno recorte="floresDer" assets={assets} clase="ua-adorno--der" ancho={22} />
      <h2 className="ua-titulo">{textos.historia}</h2>
      {assets.fotoCumpleanera && (
        <div className="ua-sello" data-aparece>
          <img className="ua-sello__foto" src={assets.fotoCumpleanera} alt={`${nombre}, la cumpleañera`} width="800" height="1001" loading="lazy" decoding="async" />
          <span className="ua-sello__estrella ua-sello__estrella--a" aria-hidden="true"><Recorte recorte="estrella3" assets={assets} /></span>
          <span className="ua-sello__estrella ua-sello__estrella--b" aria-hidden="true"><Recorte recorte="estrella6" assets={assets} /></span>
          <span className="ua-sello__estrella ua-sello__estrella--c" aria-hidden="true"><Recorte recorte="estrella9" assets={assets} /></span>
        </div>
      )}
      {evento.todoSobreMi?.length > 0 && (
        <ul className="ua-datos-sobre-mi">
          {evento.todoSobreMi.map(({ etiqueta, valor }, i) => {
            const Icono = iconoDato(etiqueta)
            return (
              <li key={etiqueta} className="ua-dato-sobre-mi" data-aparece style={{ '--ua-turno': i }}>
                <span className={`ua-dato-sobre-mi__disco ua-dato-sobre-mi__disco--${PASTELES[i % 4]}`}>
                  <Icono className="ua-icono ua-icono--dato" />
                </span>
                <span className="ua-etiqueta">{etiqueta}</span>
                <span className="ua-valor">{valor}</span>
              </li>
            )
          })}
        </ul>
      )}
      {funciones?.enlaces && evento.playlist && (
        <div className="ua-playlist" data-aparece>
          <IconoNotas className="ua-icono ua-icono--grande" />
          <h3 className="ua-playlist__titulo">{textos.playlist.replace('{nombre}', nombre)}</h3>
          <p className="ua-texto">{textos.playlistTexto}</p>
          <a className="ua-boton ua-boton--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
