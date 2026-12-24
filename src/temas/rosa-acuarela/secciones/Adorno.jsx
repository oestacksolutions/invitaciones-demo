import { DIMENSIONES, MARGEN_SOMBRA } from '../composicion.js'

// Recorte con su sombra (assets/<nombre>-sombra.webp, que mide el recorte + 40 px por lado). Va dentro de un contenedor
// posicionado, que le da el ancho; el recorte llena ese ancho. Sin sombra (por ejemplo la rama fina) se muestra solo.
export function Recorte({ recorte, assets, diferida = false, sombra = true }) {
  const dim = DIMENSIONES[recorte]
  const m = MARGEN_SOMBRA.default
  const imagen = assets[recorte]
  const proyectada = sombra ? assets[`${recorte}Sombra`] : null
  if (!imagen || !dim) return null
  return (
    <>
      {proyectada && (
        <img
          className="ra-obj__sombra"
          src={proyectada}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          loading={diferida ? 'lazy' : undefined}
          decoding="async"
        />
      )}
      <img className="ra-obj__img" src={imagen} alt="" width={dim[0]} height={dim[1]} loading={diferida ? 'lazy' : undefined} decoding="async" />
    </>
  )
}

// Adorno suelto dentro de una sección (decorativo, aria-hidden); el ancho se pasa en cqw
export default function Adorno({ recorte, assets, clase = '', ancho, sombra = true }) {
  if (!assets[recorte]) return null
  return (
    <span className={`ra-adorno ${clase}`} style={ancho ? { '--ra-ancho': `${ancho}cqw` } : undefined} aria-hidden="true" data-aparece>
      <Recorte recorte={recorte} assets={assets} diferida sombra={sombra} />
    </span>
  )
}
