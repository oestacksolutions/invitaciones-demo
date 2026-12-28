import { useRef, useState } from 'react'
import Seccion from './Seccion.jsx'
import Visor from './Visor.jsx'

// "Mi año en fotos": una segunda tira de fotos con letras, como la tarjeta pero en una grilla de 2×2 (foto-4, foto-5, foto-1 y foto-2, que
// salen de evento.galeria) con palabras en Yellowtail blanca encima: "mi", "1°", "año" (textos.historiaPalabras; "{n}" es la edad). Debajo,
// el botón "VER TODAS LAS FOTOS", que abre el visor (Visor.jsx, <dialog> accesible) con todas las fotos de evento.galeria.
const ORDEN_GRILLA = [3, 4, 0, 1] // posiciones de evento.galeria que van en la grilla

export default function Historia({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const [abierto, setAbierto] = useState(false)
  const [destino, setDestino] = useState(null)
  const boton = useRef(null)
  const fotos = (evento.galeria ?? []).map((f) => ({ ...f, url: assets[f.src] })).filter((f) => f.url)
  const grilla = fotos.length ? ORDEN_GRILLA.map((i) => fotos[i % fotos.length]) : []
  const palabras = textos.historiaPalabras.map((p) => p.replace('{n}', evento.edad))

  const cerrar = () => {
    setAbierto(false)
    // el <dialog> devuelve el foco al botón que lo abrió
    requestAnimationFrame(() => boton.current?.focus())
  }

  return (
    <Seccion funciones={funciones} clase="fl-galeria" id="fl-galeria">
      <h2 className="fl-titulo">{textos.historia}</h2>
      {grilla.length > 0 && (
        <div className="fl-hgrid" aria-hidden="true">
          {grilla.map((f, i) => (
            <span key={i} className="fl-htile" data-aparece style={{ '--i': i }}>
              <span className="fl-htile__marco">
                <img src={f.url} alt="" width="900" height="675" loading="lazy" decoding="async" />
              </span>
              {palabras[i] && <span className="fl-htile__palabra" aria-hidden="true">{palabras[i]}</span>}
            </span>
          ))}
        </div>
      )}
      {evento.fotosDeEjemplo && <p className="fl-nota">Fotos de ejemplo</p>}
      <button
        ref={boton}
        type="button"
        className="fl-boton"
        onClick={() => {
          setDestino(boton.current?.closest('[data-tema]') ?? document.body)
          setAbierto(true)
        }}
        aria-haspopup="dialog"
        disabled={fotos.length === 0}
      >
        {textos.verGaleria}
      </button>
      {abierto && <Visor fotos={fotos} textos={textos} onCerrar={cerrar} destino={destino} />}
    </Seccion>
  )
}
