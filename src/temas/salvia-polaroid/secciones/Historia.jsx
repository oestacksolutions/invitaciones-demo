import { IconoNotas } from './IconosLinea.jsx'
import Polaroid from './Polaroid.jsx'
import Seccion from './Seccion.jsx'

// Historia: título, texto y una segunda polaroid con foto-beso, cinta-washi arriba y un corazoncito dibujado abajo.
// Con funciones.enlaces, debajo va la playlist en una cajita salvia oscuro.
export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  return (
    <Seccion clase="sp-historia" id="sp-historia" funciones={funciones}>
      <h2 className="sp-titulo">{textos.historia}</h2>
      <p className="sp-historia__texto">{evento.historia ?? textos.historiaTexto}</p>
      <Polaroid assets={assets} foto={assets.fotoBeso} alt="" clase="sp-polaroid--historia">
        <svg className="sp-corazon" viewBox="0 0 40 36" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M20 31 C8 22 4 15 8 9 C11.5 4 18 6 20 11 C22 5.5 29 4 32 9.5 C35.5 16 31 23 20 31 Z" />
        </svg>
      </Polaroid>
      {funciones?.enlaces && evento.playlist && (
        <div className="sp-caja sp-caja--playlist" data-aparece>
          <IconoNotas className="sp-icono--claro" />
          <h3 className="sp-titulo-claro">{textos.playlist}</h3>
          <p className="sp-texto-claro">{textos.playlistTexto}</p>
          <a className="sp-boton" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
