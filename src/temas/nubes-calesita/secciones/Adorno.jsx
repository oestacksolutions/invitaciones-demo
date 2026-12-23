import { DIMENSIONES, MARGEN_SOMBRA } from '../composicion.js'

// Recorte con su sombra (assets/<nombre>-sombra.webp, que mide el recorte + 40 px por lado). Va dentro de un contenedor
// posicionado, que le da el ancho; el recorte llena ese ancho.
export function Recorte({ recorte, assets, diferida = false }) {
  const dim = DIMENSIONES[recorte]
  const m = MARGEN_SOMBRA.default
  const imagen = assets[recorte]
  const sombra = assets[`${recorte}Sombra`]
  if (!imagen || !dim) return null
  return (
    <>
      {sombra && (
        <img
          className="nc-obj__sombra"
          src={sombra}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          loading={diferida ? 'lazy' : undefined}
          decoding="async"
        />
      )}
      <img className={`nc-obj__img${sombra ? '' : ' nc-obj__img--sola'}`} src={imagen} alt="" width={dim[0]} height={dim[1]} loading={diferida ? 'lazy' : undefined} decoding="async" />
    </>
  )
}

// Adorno de sección: bordado decorativo (aria-hidden, sin foco), en el flujo de la sección, encima del título, sin tapar texto.
// clase: --izq / --der lo asoma de un costado (ver base.css); ancho en cqw con --nc-ancho.
export default function Adorno({ recorte, assets, clase = '', ancho }) {
  if (!assets[recorte]) return null
  return (
    <span className={`nc-adorno ${clase}`} style={ancho ? { '--nc-ancho': `${ancho}cqw` } : undefined} data-aparece aria-hidden="true">
      <Recorte recorte={recorte} assets={assets} diferida />
    </span>
  )
}
