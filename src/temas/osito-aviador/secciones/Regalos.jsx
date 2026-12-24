import { useCopiar } from '../../../comun/useCopiar.js'
import Adorno from './Adorno.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerme un regalo": el regalo asomando de un costado, "¡El mejor regalo es tu presencia!", el texto, alias y CBU con "Copiar" y el
// recuadro "Mis talles" (evento.talles: ropa y calzado).
// Pro (funciones.regaloDinero): debajo de todo, "Mi alcancía" con la alcancía celeste y los montos.
export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)
  const talles = [
    [textos.tallesRopa, evento.talles?.ropa],
    [textos.tallesCalzado, evento.talles?.calzado],
  ].filter(([, valor]) => valor)

  return (
    <Seccion funciones={funciones} clase="oa-regalos" id="oa-regalos">
      <Adorno recorte="regalo" assets={assets} clase="oa-adorno--der" ancho={30} />
      <h2 className="oa-titulo">{textos.regalos}</h2>
      <p className="oa-destacado">{textos.regaloPresencia}</p>
      <p className="oa-texto">{evento.fraseRegalos}</p>
      {funciones?.enlaces && evento.listaDeseos && (
        <div className="oa-botones">
          <a className="oa-boton" href={evento.listaDeseos} target="_blank" rel="noopener noreferrer" aria-label={`${textos.verListaDeseos} (se abre en una pestaña nueva)`}>
            {textos.verListaDeseos}
          </a>
        </div>
      )}
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="oa-dato-copiar">
          <p className="oa-etiqueta">{nombre}</p>
          <p className="oa-valor">{valor}</p>
          <button type="button" className="oa-boton oa-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p className="oa-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="oa-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="oa-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <div className="oa-talles">
          <h3 className="oa-talles__titulo">{textos.talles}</h3>
          <dl>
            {talles.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt className="oa-etiqueta">{nombre}</dt>
                <dd className="oa-valor">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {funciones?.regaloDinero && <RegaloDinero evento={evento} tema={tema} funciones={funciones} />}
    </Seccion>
  )
}
