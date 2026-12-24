import { useCopiar } from '../../../comun/useCopiar.js'
import Adorno from './Adorno.jsx'
import { Corazon } from './Iconos.jsx'
import Seccion from './Seccion.jsx'

// "Una nota" (con un corazoncito, el texto de evento.nota y el ramito debajo) y, después, "Si querés hacerme un regalo": alias y CBU
// con "COPIAR" (píldora con borde rosa viejo) y el recuadro "Mis talles" (evento.talles: ropa y calzado).
export default function Regalos({ evento, tema }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const nota = evento.nota ?? {}
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)
  const talles = [
    [textos.tallesRopa, evento.talles?.ropa],
    [textos.tallesCalzado, evento.talles?.calzado],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="ra-regalos" id="ra-regalos">
      <h2 className="ra-titulo ra-titulo--nota">
        <Corazon className="ra-titulo__corazon" />
        <span className="ra-titulo__texto">{nota.titulo ?? textos.nota}</span>
      </h2>
      <p className="ra-texto">{nota.texto ?? textos.notaTexto}</p>
      <Adorno recorte="ramito" assets={assets} clase="ra-adorno--centro" ancho={52} />
      <h2 className="ra-titulo ra-titulo--chico ra-regalos__titulo">
        <span className="ra-titulo__texto">{textos.regalos}</span>
      </h2>
      {evento.fraseRegalos && <p className="ra-texto">{evento.fraseRegalos}</p>}
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="ra-dato-copiar">
          <p className="ra-etiqueta">{nombre}</p>
          <p className="ra-valor">{valor}</p>
          <button type="button" className="ra-boton ra-boton--borde ra-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p className="ra-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="ra-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="ra-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <div className="ra-talles">
          <h3 className="ra-talles__titulo">{textos.talles}</h3>
          <dl>
            {talles.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt className="ra-etiqueta">{nombre}</dt>
                <dd className="ra-valor">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </Seccion>
  )
}
