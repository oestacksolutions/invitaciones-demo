import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import Dialogo from './Dialogo.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import { IconoCamara } from './IconosLinea.jsx'
import Polaroid from './Polaroid.jsx'
import Seccion from './Seccion.jsx'

// Álbum compartido (Pro): una polaroid con el QR adentro (sobre fondo blanco) y debajo los botones (en la demo no se sube nada)
export default function Album({ tema, funciones }) {
  const botonVer = useRef(null)
  const { entrada, fotos, aviso, elegir, abrirSelector, qr } = useAlbum()
  const [viendo, setViendo] = useState(false)
  const { textos, assets } = tema
  const ejemplos = ['fotoAbrazo', 'fotoBeso'].map((n) => assets[n]).filter(Boolean)
  // la misma dirección que codifica el QR
  const enlace = `${window.location.origin}${window.location.pathname}#album`
  // cierra la ventana y devuelve el foco al botón que la abrió
  const cerrar = () => {
    setViendo(false)
    requestAnimationFrame(() => botonVer.current?.focus())
  }
  const lista = (urls) => (
    <ul className="sp-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion clase="sp-album" id="album" funciones={funciones}>
      <Polaroid
        assets={assets}
        clase="sp-polaroid--album"
        hueco={
          <svg className="sp-album__qr" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
            <rect x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} fill="var(--t-blanco)" />
            <path d={qr.ruta} fill="black" shapeRendering="crispEdges" />
          </svg>
        }
      />
      <IconoAnimado icono={IconoCamara} funciones={funciones} />
      <h2 className="sp-titulo">{textos.album}</h2>
      <p className="sp-album__texto">{textos.albumTexto}</p>
      <a className="sp-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="sp-botones sp-botones--album">
        <button ref={botonVer} type="button" className="sp-boton sp-boton--pildora sp-boton--oscuro" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="sp-boton sp-boton--pildora sp-boton--oscuro" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="sp-aviso" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="sp-aviso">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="sp-botones">
            <button type="button" className="sp-boton sp-boton--pildora" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
