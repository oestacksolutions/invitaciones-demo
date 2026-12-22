import { ASPECTO, COLLAGE, VENTANA_POLAROID } from '../composicion.js'
import { Recorte } from './Adorno.jsx'

// Un objeto de la tapa: posición, rotación y capa según composicion.js (% del ancho del collage).
// recorte: nombre del asset (con su -sombra opcional); sin recorte es una pieza hecha en CSS.
function Objeto({ clave, recorte, assets, clase = '', children, encima = null }) {
  const { x, y, ancho, rot, z } = COLLAGE[clave]
  const estilo = { left: `${x}%`, top: `${y}cqw`, width: `${ancho}cqw`, zIndex: z, '--sp-rot': `${rot}deg` }
  return (
    <div className={`sp-obj sp-obj--${clave} ${clase}`} style={estilo} aria-hidden={recorte ? 'true' : undefined}>
      {recorte ? <Recorte recorte={recorte} assets={assets}>{children}</Recorte> : children}
      {encima}
    </div>
  )
}

// Tapa: sobre abierto con la tarjeta "Save the date", ramos, la polaroid con cinta y la tarjeta de nombres, sobre papel blanco y acuarela.
export default function Collage({ evento, tema }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [anio, mes, dia] = evento.fecha.split('-')
  const fecha = `${dia}.${mes}.${anio.slice(2)}`
  const v = VENTANA_POLAROID

  return (
    <div className="sp-collage" style={{ '--sp-aspecto-fecha': ASPECTO.tarjetaFecha, '--sp-aspecto-nombres': ASPECTO.tarjetaNombres }}>
      {assets.acuarelaSalvia && <img className="sp-acuarela" src={assets.acuarelaSalvia} alt="" aria-hidden="true" style={{ left: `${COLLAGE.acuarela.x}%`, top: `${COLLAGE.acuarela.y}cqw`, width: `${COLLAGE.acuarela.ancho}cqw` }} />}
      <Objeto clave="ramoEsquina" recorte="ramoEsquinaSup" assets={assets} />
      <Objeto clave="sobreAbierto" recorte="sobreAbierto" assets={assets} />

      <Objeto clave="tarjetaFecha" assets={assets} clase="sp-tarjeta-fecha">
        <p className="sp-fecha__titulo">{textos.saveTheDate}</p>
        <p className="sp-fecha__dia">{fecha}</p>
      </Objeto>

      <Objeto clave="ramillete" recorte="ramillete" assets={assets} />

      <Objeto
        clave="polaroid"
        recorte="polaroidMarco"
        assets={assets}
        encima={<p className="sp-polaroid__leyenda">{textos.teAmo}</p>}
      >
        {assets.fotoAbrazo && (
          <img
            className="sp-polaroid__foto"
            src={assets.fotoAbrazo}
            alt={textos.fotoAbrazoAlt}
            width="800"
            height="1001"
            style={{ left: `${v.x}%`, top: `${v.y}%`, width: `${v.ancho}%`, height: `${v.alto}%` }}
            decoding="async"
          />
        )}
      </Objeto>
      <Objeto clave="cinta" recorte="cintaWashi" assets={assets} />

      <Objeto clave="tarjetaNombres" assets={assets} clase="sp-tarjeta-nombres">
        <div className="sp-nombres__cuerpo">
          <p className="sp-nombres__texto">{textos.nosInvitan}</p>
          <h1 className="sp-nombres">
            <span className="sp-nombres__a">{a}</span>
            <span className="sp-nombres__y">&amp;</span>
            <span className="sp-nombres__b">{b}</span>
          </h1>
          <p className="sp-nombres__hora">{textos.alas.replace('{hora}', evento.recepcion.hora)}</p>
        </div>
      </Objeto>
    </div>
  )
}
