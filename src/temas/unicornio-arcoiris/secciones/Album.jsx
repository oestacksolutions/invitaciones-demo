import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import Adorno from './Adorno.jsx'
import Dialogo from './Dialogo.jsx'
import { IconoCamara } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Las fotos del cumple" (Pro): el QR del álbum compartido (sobre fondo blanco, para que se lea) dentro de una tarjeta crema con
// borde ondulado de sello (el mismo marco que la foto de Historia), y "VER FOTOS" y "SUBIR FOTOS". En la demo no se sube nada. Adorno: una nube.
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = [assets.fotoCumpleanera].filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="ua-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion funciones={funciones} clase="ua-album" id="album">
      <Adorno recorte="nubeChica" assets={assets} clase="ua-adorno--izq" ancho={28} />
      <IconoAnimado icono={IconoCamara} funciones={funciones} />
      <h2 className="ua-titulo">{textos.album}</h2>
      <p className="ua-texto">{textos.albumTexto}</p>
      <div className="ua-sello ua-qr" data-aparece>
        <svg className="ua-qr__codigo" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect className="ua-qr__fondo" x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} />
          <path className="ua-qr__tinta" d={qr.ruta} shapeRendering="crispEdges" />
        </svg>
      </div>
      <a className="ua-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="ua-botones">
        <button ref={botonVer} type="button" className="ua-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="ua-boton" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="ua-nota" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="ua-nota">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="ua-botones">
            <button type="button" className="ua-boton ua-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
