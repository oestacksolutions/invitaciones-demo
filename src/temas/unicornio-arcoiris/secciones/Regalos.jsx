import { useCopiar } from '../../../comun/useCopiar.js'
import { Recorte } from './Adorno.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerme un regalo": el regalo arriba (con corazoncitos sueltos a los costados), el texto, alias y CBU con "Copiar" y el
// recuadro "Mis talles" (evento.talles: ropa y calzado).
// Pro (funciones.regaloDinero): debajo, "Mi alcancía" con el chanchito y los montos.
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
    <Seccion funciones={funciones} clase="ua-regalos" id="ua-regalos">
      <span className="ua-regalo-fila" aria-hidden="true">
        <span className="ua-regalo-fila__lado">
          <span className="ua-suelto-chico ua-suelto-chico--a"><Recorte recorte="corazon1" assets={assets} /></span>
          <span className="ua-suelto-chico ua-suelto-chico--b"><Recorte recorte="corazon4" assets={assets} /></span>
        </span>
        <span className="ua-regalo-fila__regalo"><Recorte recorte="regalo" assets={assets} /></span>
        <span className="ua-regalo-fila__lado">
          <span className="ua-suelto-chico ua-suelto-chico--b"><Recorte recorte="corazon2" assets={assets} /></span>
          <span className="ua-suelto-chico ua-suelto-chico--a"><Recorte recorte="corazon5" assets={assets} /></span>
        </span>
      </span>
      <h2 className="ua-titulo">{textos.regalos}</h2>
      <p className="ua-texto">{evento.fraseRegalos}</p>
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="ua-dato-copiar">
          <p className="ua-etiqueta">{nombre}</p>
          <p className="ua-valor">{valor}</p>
          <button type="button" className="ua-boton ua-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p className="ua-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="ua-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="ua-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <div className="ua-talles">
          <h3 className="ua-talles__titulo">{textos.talles}</h3>
          <dl>
            {talles.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt className="ua-etiqueta">{nombre}</dt>
                <dd className="ua-valor">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {funciones?.regaloDinero && <RegaloDinero evento={evento} tema={tema} funciones={funciones} />}
    </Seccion>
  )
}
