import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import Adorno from './Adorno.jsx'
import Dialogo from './Dialogo.jsx'
import { IconoCamara } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Las fotos del cumple" (Pro): el QR del álbum compartido (sobre fondo blanco, para que se lea) dentro de una tarjeta blanca con
// el marco beige fino de las fotos, y "VER FOTOS" y "SUBIR FOTOS". En la demo no se sube nada. Adorno: nube-2.
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = [assets.foto1].filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="oa-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion funciones={funciones} clase="oa-album" id="album">
      <Adorno recorte="nube2" assets={assets} clase="oa-adorno--izq" ancho={28} />
      <IconoAnimado icono={IconoCamara} funciones={funciones} />
      <h2 className="oa-titulo">{textos.album}</h2>
      <p className="oa-texto">{textos.albumTexto}</p>
      <div className="oa-qr" data-aparece>
        <svg className="oa-qr__codigo" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
          <rect className="oa-qr__fondo" x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} />
          <path className="oa-qr__tinta" d={qr.ruta} shapeRendering="crispEdges" />
        </svg>
      </div>
      <a className="oa-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="oa-botones">
        <button ref={botonVer} type="button" className="oa-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="oa-boton" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="oa-nota" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="oa-nota">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="oa-botones">
            <button type="button" className="oa-boton oa-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
