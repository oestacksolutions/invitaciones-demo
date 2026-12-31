import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { FranjaChica } from '../Tarjeta.jsx'
import Dialogo from './Dialogo.jsx'
import { IconoCamara } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Las fotos del cumple" (Pro): el QR del álbum compartido dentro de una mini tarjeta blanca con la sombra de la tarjeta impresa (el QR va
// sobre blanco, grande y con su margen, para que se lea), con una mini franja de foto con un corazón al lado, y "VER FOTOS" y "SUBIR FOTOS".
// En la demo no se sube nada. Con animaciones la tarjeta entra como apoyándose (leve giro que se corrige).
export default function Album({ evento, tema, funciones }) {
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
    <ul className="fl-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion funciones={funciones} clase="fl-album" id="album">
      <IconoAnimado icono={IconoCamara} funciones={funciones} />
      <h2 className="fl-titulo">{textos.album}</h2>
      <p className="fl-texto">{textos.albumTexto}</p>
      <div className="fl-album__escena">
        <span className="fl-qr-tarjeta" data-aparece>
          <svg className="fl-qr__codigo" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect className="fl-qr__fondo" x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} />
            <path className="fl-qr__tinta" d={qr.ruta} shapeRendering="crispEdges" />
          </svg>
        </span>
        <FranjaChica evento={evento} tema={tema} letra="♥" foto="foto4" />
      </div>
      <a className="fl-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="fl-botones">
        <button ref={botonVer} type="button" className="fl-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="fl-boton" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="fl-nota" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="fl-nota">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="fl-botones">
            <button type="button" className="fl-boton fl-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
