import { DIMENSIONES, MARGEN_SOMBRA, VENTANA_POLAROID } from '../composicion.js'

// Polaroid hecha con polaroid-marco (la foto va dentro del hueco, debajo del papel), su sombra, la cinta-washi arriba y
// una leyenda opcional en el borde de abajo (children). `hueco` (Pro): contenido propio en lugar de la foto (el QR del álbum). Decorativa si no lleva alt.
export default function Polaroid({ assets, foto, alt = '', clase = '', children, hueco = null }) {
  const [w, h] = DIMENSIONES.polaroidMarco
  const m = MARGEN_SOMBRA.default
  const v = VENTANA_POLAROID
  if (!assets.polaroidMarco) return null
  return (
    <figure className={`sp-polaroid ${clase}`} data-aparece>
      {assets.polaroidMarcoSombra && (
        <img className="sp-obj__sombra" src={assets.polaroidMarcoSombra} alt="" aria-hidden="true" width={w + 2 * m} height={DIMENSIONES.polaroidMarco[1] + 2 * m} style={{ left: `${(-m / w) * 100}%`, top: `${(-m / h) * 100}%`, width: `${((w + 2 * m) / w) * 100}%` }} loading="lazy" />
      )}
      {foto && <img className="sp-polaroid__foto" src={foto} alt={alt} width="800" height="1001" style={{ left: `${v.x}%`, top: `${v.y}%`, width: `${v.ancho}%`, height: `${v.alto}%` }} loading="lazy" decoding="async" />}
      {hueco && (
        <div className="sp-polaroid__hueco" style={{ left: `${v.x}%`, top: `${v.y}%`, width: `${v.ancho}%`, height: `${v.alto}%` }}>
          {hueco}
        </div>
      )}
      <img className="sp-obj__img" src={assets.polaroidMarco} alt="" aria-hidden="true" width={w} height={h} loading="lazy" />
      {children && <div className="sp-polaroid__leyenda">{children}</div>}
      {assets.cintaWashi && <img className="sp-polaroid__cinta" src={assets.cintaWashi} alt="" aria-hidden="true" width="360" height="80" loading="lazy" />}
    </figure>
  )
}
