import { useRef, useState } from 'react'
import { DIMENSIONES, POLAROID } from '../composicion.js'
import Adorno from './Adorno.jsx'
import { Corazon, IconoCamara } from './Iconos.jsx'
import Seccion from './Seccion.jsx'
import Visor from './Visor.jsx'

// "Galería de fotos": el título en Allura con una camarita de línea fina, una polaroid grande con foto-3 (horizontal, recortada al
// cuadrado del marco) con cinta washi en una esquina y el ramito asomando en la otra, y el botón "VER GALERÍA ♥", que abre el visor
// (Visor.jsx, <dialog> accesible) con las fotos de evento.galeria. Las fotos son de ejemplo hasta que se reemplacen (evento.fotosDeEjemplo).
const [HUECO_X, HUECO_Y, HUECO_L] = [POLAROID.hueco.x, POLAROID.hueco.y, POLAROID.hueco.lado]
const [MARCO_W, MARCO_H] = POLAROID.marco
const M = 40 // margen de la sombra del marco (px del archivo)

export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [abierto, setAbierto] = useState(false)
  const boton = useRef(null)
  const [destino, setDestino] = useState(null)
  const fotos = (evento.galeria ?? []).map((f) => ({ ...f, url: assets[f.src] })).filter((f) => f.url)
  const portada = assets.foto3 ?? fotos[0]?.url

  const cerrar = () => {
    setAbierto(false)
    // el <dialog> devuelve el foco al botón que lo abrió
    requestAnimationFrame(() => boton.current?.focus())
  }

  return (
    <Seccion funciones={funciones} clase="ra-galeria" id="ra-galeria">
      <h2 className="ra-titulo">
        <IconoCamara className="ra-titulo__camara" />
        <span className="ra-titulo__texto">{textos.historia}</span>
      </h2>
      {portada && (
        <div className="ra-galeria__escena" aria-hidden="true">
          <span className="ra-polaroid ra-polaroid--g" data-aparece>
            {assets.polaroidMarcoSombra && (
              <img className="ra-polaroid__sombra" src={assets.polaroidMarcoSombra} alt="" width={MARCO_W + 2 * M} height={MARCO_H + 2 * M} style={{ left: `${(-M / MARCO_W) * 100}%`, top: `${(-M / MARCO_H) * 100}%`, width: `${((MARCO_W + 2 * M) / MARCO_W) * 100}%` }} loading="lazy" decoding="async" />
            )}
            <img className="ra-polaroid__foto" src={portada} alt="" loading="lazy" decoding="async" style={{ left: `${(HUECO_X / MARCO_W) * 100}%`, top: `${(HUECO_Y / MARCO_H) * 100}%`, width: `${(HUECO_L / MARCO_W) * 100}%`, height: `${(HUECO_L / MARCO_H) * 100}%` }} />
            {assets.polaroidMarco && <img className="ra-polaroid__marco" src={assets.polaroidMarco} alt="" width={MARCO_W} height={MARCO_H} loading="lazy" decoding="async" />}
            {assets.cintaWashi && <img className="ra-cinta ra-cinta--g" src={assets.cintaWashi} alt="" width={DIMENSIONES.cintaWashi[0]} height={DIMENSIONES.cintaWashi[1]} loading="lazy" decoding="async" />}
          </span>
          <Adorno recorte="ramito" assets={assets} clase="ra-adorno--esquina" ancho={42} />
        </div>
      )}
      {evento.fotosDeEjemplo && <p className="ra-nota">Fotos de ejemplo</p>}
      <div className="ra-botones">
        <button ref={boton} type="button" className="ra-boton" onClick={() => {
            setDestino(boton.current?.closest('[data-tema]') ?? document.body)
            setAbierto(true)
          }} aria-haspopup="dialog" disabled={fotos.length === 0}>
          {textos.verGaleria}
          <Corazon className="ra-boton__corazon" />
        </button>
      </div>
      {abierto && <Visor fotos={fotos} textos={textos} onCerrar={cerrar} destino={destino} />}
    </Seccion>
  )
}
