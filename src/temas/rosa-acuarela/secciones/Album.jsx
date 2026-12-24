import { useRef, useState } from 'react'
import { useAlbum } from '../../../comun/useAlbum.js'
import { DIMENSIONES, POLAROID } from '../composicion.js'
import Adorno from './Adorno.jsx'
import Dialogo from './Dialogo.jsx'
import { IconoCamaraDibujada } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Las fotos del cumple" (Pro): el título en Allura con una camarita de línea fina, el QR del álbum compartido dentro de una polaroid
// (el QR va sobre blanco, grande y con su margen, para que se lea) con cinta washi, y "VER FOTOS" y "SUBIR FOTOS". En la demo no se sube
// nada. Con animaciones la polaroid cae y la cinta se estira (mismas reglas que la galería). Adorno: el ramito.
const [HUECO_X, HUECO_Y, HUECO_L] = [POLAROID.hueco.x, POLAROID.hueco.y, POLAROID.hueco.lado]
const [MARCO_W, MARCO_H] = POLAROID.marco
const M = 40 // margen de la sombra del marco (px del archivo)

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
    <ul className="ra-album__fotos">
      {urls.map((url, i) => (
        <li key={url}>
          <img src={url} alt={`Foto ${i + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )

  return (
    <Seccion funciones={funciones} clase="ra-album" id="album">
      <h2 className="ra-titulo">
        <IconoAnimado icono={IconoCamaraDibujada} funciones={funciones} clase="ra-pro-icono--titulo" />
        <span className="ra-titulo__texto">{textos.album}</span>
      </h2>
      <p className="ra-texto">{textos.albumTexto}</p>
      <div className="ra-galeria__escena ra-album__escena">
        <span className="ra-polaroid ra-polaroid--g ra-polaroid--album" data-aparece>
          {assets.polaroidMarcoSombra && (
            <img className="ra-polaroid__sombra" src={assets.polaroidMarcoSombra} alt="" aria-hidden="true" width={MARCO_W + 2 * M} height={MARCO_H + 2 * M} style={{ left: `${(-M / MARCO_W) * 100}%`, top: `${(-M / MARCO_H) * 100}%`, width: `${((MARCO_W + 2 * M) / MARCO_W) * 100}%` }} loading="lazy" decoding="async" />
          )}
          <span className="ra-album__qr" style={{ left: `${(HUECO_X / MARCO_W) * 100}%`, top: `${(HUECO_Y / MARCO_H) * 100}%`, width: `${(HUECO_L / MARCO_W) * 100}%`, height: `${(HUECO_L / MARCO_H) * 100}%` }}>
            <svg className="ra-qr__codigo" viewBox={qr.viewBox} role="img" aria-label="Código QR del álbum compartido">
              <rect className="ra-qr__fondo" x="-2" y="-2" width={qr.lado + 4} height={qr.lado + 4} />
              <path className="ra-qr__tinta" d={qr.ruta} shapeRendering="crispEdges" />
            </svg>
          </span>
          {assets.polaroidMarco && <img className="ra-polaroid__marco" src={assets.polaroidMarco} alt="" aria-hidden="true" width={MARCO_W} height={MARCO_H} loading="lazy" decoding="async" />}
          {assets.cintaWashi && <img className="ra-cinta ra-cinta--g" src={assets.cintaWashi} alt="" aria-hidden="true" width={DIMENSIONES.cintaWashi[0]} height={DIMENSIONES.cintaWashi[1]} loading="lazy" decoding="async" />}
        </span>
        <Adorno recorte="ramito" assets={assets} clase="ra-adorno--esquina" ancho={40} />
      </div>
      <a className="ra-album__enlace" href={enlace} target="_blank" rel="noopener noreferrer" aria-label="Abrir el álbum compartido (se abre en una pestaña nueva)">
        Abrir el álbum
      </a>
      <input ref={entrada} type="file" accept="image/*" multiple hidden onChange={elegir} />
      <div className="ra-botones">
        <button ref={botonVer} type="button" className="ra-boton" onClick={() => setViendo(true)}>
          {textos.verFotos}
        </button>
        <button type="button" className="ra-boton" onClick={abrirSelector}>
          {textos.subirFotos}
        </button>
      </div>
      <p className="ra-nota" role="status">
        {aviso}
      </p>
      {fotos.length > 0 && lista(fotos.map((f) => f.url))}
      {viendo && (
        <Dialogo titulo={textos.album} onCerrar={cerrar}>
          <p className="ra-nota">Demo: las fotos son de ejemplo.</p>
          {lista([...fotos.map((f) => f.url), ...ejemplos])}
          <div className="ra-botones">
            <button type="button" className="ra-boton ra-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </Seccion>
  )
}
