import { DIMENSIONES, MARGEN_SOMBRA } from '../composicion.js'

// Recorte con su sombra (assets/<nombre>-sombra.webp, que mide el recorte + 40 px por lado). Va dentro de un contenedor
// posicionado, que le da el ancho; el recorte llena ese ancho. Sin sombra se usa --t-sombra-recorte (CSS).
export function Recorte({ recorte, assets }) {
  const dim = DIMENSIONES[recorte]
  const m = MARGEN_SOMBRA.default
  const imagen = assets[recorte]
  const sombra = assets[`${recorte}Sombra`]
  if (!imagen || !dim) return null
  return (
    <>
      {sombra && (
        <img
          className="fl-obj__sombra"
          src={sombra}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          decoding="async"
        />
      )}
      <img className={`fl-obj__img${sombra ? '' : ' fl-obj__img--sola'}`} src={imagen} alt="" width={dim[0]} height={dim[1]} decoding="async" />
    </>
  )
}
