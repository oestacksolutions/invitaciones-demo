import { useCopiar } from '../../../comun/useCopiar.js'
import { GlobitoChico } from '../Tarjeta.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerle un regalo": alias y CBU en bloques "dato | detalle" con "COPIAR" (píldora con borde) y "Sus talles" (evento.talles:
// ropa y calzado).
export default function Regalos({ evento, tema }) {
  const { aviso, copiar } = useCopiar()
  const { textos } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)
  const talles = [
    [textos.tallesRopa, evento.talles?.ropa],
    [textos.tallesCalzado, evento.talles?.calzado],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="os-regalos" id="os-regalos">
      <GlobitoChico tema={tema} foto="foto3" />
      <h2 className="os-titulo-seccion">{textos.regalos}</h2>
      {evento.fraseRegalos && <p className="os-texto">{evento.fraseRegalos}</p>}
      <dl className="os-filas">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="os-fila">
            <dt className="os-fila__dato">{nombre}</dt>
            <dd className="os-fila__detalle">
              <span className="os-valor">{valor}</span>
              <button type="button" className="os-boton os-boton--borde os-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
                {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {evento.titularAlias && <p className="os-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="os-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="os-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <>
          <h3 className="os-subtitulo">{textos.talles}</h3>
          <dl className="os-filas">
            {talles.map(([nombre, valor]) => (
              <div key={nombre} className="os-fila">
                <dt className="os-fila__dato">{nombre}</dt>
                <dd className="os-fila__detalle">{valor}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
    </Seccion>
  )
}
