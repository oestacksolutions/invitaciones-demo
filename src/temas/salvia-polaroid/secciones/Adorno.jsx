import { DIMENSIONES, MARGEN_SOMBRA } from '../composicion.js'

// Recorte con su sombra (assets/<nombre>-sombra.webp, que mide el recorte + un margen por lado). Va dentro de un contenedor
// posicionado; children se dibuja entre la sombra y el recorte (la foto dentro del marco de polaroid).
// Sin sombra (cinta-washi) el recorte usa el drop-shadow de --t-sombra-recorte.
export function Recorte({ recorte, assets, children, diferida = false }) {
  const dim = DIMENSIONES[recorte]
  const m = MARGEN_SOMBRA[recorte] ?? MARGEN_SOMBRA.default
  const imagen = assets[recorte]
  const sombra = assets[`${recorte}Sombra`]
  if (!imagen) return null
  return (
    <>
      {sombra && (
        <img
          className="sp-obj__sombra"
          src={sombra}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          loading={diferida ? 'lazy' : undefined}
          decoding="async"
        />
      )}
      {children}
      <img className={`sp-obj__img${sombra ? '' : ' sp-obj__img--sola'}`} src={imagen} alt="" width={dim[0]} height={dim[1]} loading={diferida ? 'lazy' : undefined} decoding="async" />
    </>
  )
}

// Adorno de sección: recorte decorativo (aria-hidden, sin foco). Su posición, ancho y rotación van por CSS (clase propia en base.css).
export default function Adorno({ recorte, assets, clase = '' }) {
  if (!assets[recorte]) return null
  return (
    <span className={`sp-adorno ${clase}`} data-aparece aria-hidden="true">
      <Recorte recorte={recorte} assets={assets} diferida />
    </span>
  )
}
