import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { GlobitoChico } from '../Tarjeta.jsx'
import Dialogo from './Dialogo.jsx'
import { IconoCamara } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Las fotos del cumple" (Pro): el QR del álbum compartido dentro de una mini tarjeta blanca con la sombra de la tarjeta (el QR va
// sobre blanco, grande y con su margen, para que se lea), con un globito con foto al lado, y "VER FOTOS" y "SUBIR FOTOS".
// En la demo no se sube nada. Con animaciones la tarjeta entra como apoyándose (leve giro que se corrige).
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = [assets.foto1, assets.foto3].filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="os-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion funciones={funciones} clase="os-album" id="album">
      <IconoAnimado icono={IconoCamara} funciones={funciones} />
      <h2 className="os-titulo-seccion">{textos.album}</h2>
      <p className="os-texto">{textos.albumTexto}</p>
      <div className="os-album__escena">
        <span className="os-qr-tarjeta" data-aparece>
          <svg className="os-qr__codigo" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect className="os-qr__fondo" x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} />
            <path className="os-qr__tinta" d={qr.ruta} shapeRendering="crispEdges" />
          </svg>
        </span>
        <GlobitoChico tema={tema} foto="foto4" />
      </div>
      <a className="os-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="os-botones">
        <button ref={botonVer} type="button" className="os-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="os-boton" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="os-nota" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="os-nota">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="os-botones">
            <button type="button" className="os-boton os-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
