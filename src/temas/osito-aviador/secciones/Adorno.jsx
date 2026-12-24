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
          className="oa-obj__sombra"
          src={sombra}
          alt=""
          width={dim[0] + 2 * m}
          height={dim[1] + 2 * m}
          style={{ left: `${(-m / dim[0]) * 100}%`, top: `${(-m / dim[1]) * 100}%`, width: `${((dim[0] + 2 * m) / dim[0]) * 100}%` }}
          loading={diferida ? 'lazy' : undefined}
          decoding="async"
        />
      )}
      <img className={`oa-obj__img${sombra ? '' : ' oa-obj__img--sola'}`} src={imagen} alt="" width={dim[0]} height={dim[1]} loading={diferida ? 'lazy' : undefined} decoding="async" />
    </>
  )
}

// Adorno de sección: recorte decorativo (aria-hidden, sin foco), en el flujo de la sección, encima del título, sin tapar texto.
// clase: --izq / --der lo asoma de un costado (ver base.css); ancho en cqw con --oa-ancho.
export default function Adorno({ recorte, assets, clase = '', ancho }) {
  if (!assets[recorte]) return null
  return (
    <span className={`oa-adorno ${clase}`} style={ancho ? { '--oa-ancho': `${ancho}cqw` } : undefined} data-aparece aria-hidden="true">
      <Recorte recorte={recorte} assets={assets} diferida />
    </span>
  )
}

// Varias piezas chicas sueltas en fila (estrellas o corazones): ['estrella3', 'estrella7', …] con su ancho en cqw
export function Sueltos({ piezas, assets, clase = '' }) {
  return (
    <span className={`oa-sueltos ${clase}`} data-aparece aria-hidden="true">
      {piezas.map(([recorte, ancho], i) =>
        assets[recorte] ? (
          <span key={recorte} className={`oa-suelto oa-suelto--${i % 2 ? 'b' : 'a'}`} style={{ width: `${ancho}cqw` }}>
            <Recorte recorte={recorte} assets={assets} diferida />
          </span>
        ) : null,
      )}
    </span>
  )
}
