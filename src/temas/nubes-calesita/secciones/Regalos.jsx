import { useCopiar } from '../../../comun/useCopiar.js'
import { Recorte } from './Adorno.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerme un regalo": el regalo bordado chico arriba (con perlas sueltas a los costados), el texto, alias y CBU con
// "Copiar" y el recuadro "Mis talles" (evento.talles: ropa y calzado). Pro (funciones.regaloDinero): debajo, "Mi alcancía".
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
    <Seccion funciones={funciones} clase="nc-regalos" id="nc-regalos">
      <span className="nc-regalo-fila" aria-hidden="true">
        <span className="nc-regalo-fila__perlas">
          <span className="nc-perlita nc-perlita--a"><Recorte recorte="perla3" assets={assets} /></span>
          <span className="nc-perlita nc-perlita--b"><Recorte recorte="perla6" assets={assets} /></span>
        </span>
        <span className="nc-regalo-fila__regalo"><Recorte recorte="regalo" assets={assets} /></span>
        <span className="nc-regalo-fila__perlas">
          <span className="nc-perlita nc-perlita--c"><Recorte recorte="perla1" assets={assets} /></span>
          <span className="nc-perlita nc-perlita--d"><Recorte recorte="perla5" assets={assets} /></span>
        </span>
      </span>
      <h2 className="nc-titulo">{textos.regalos}</h2>
      <p className="nc-texto">{evento.fraseRegalos}</p>
      {datos.map(([nombre, valor]) => (
        <div key={nombre} className="nc-dato-copiar">
          <p className="nc-etiqueta">{nombre}</p>
          <p className="nc-valor">{valor}</p>
          <button type="button" className="nc-boton nc-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
            {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
          </button>
        </div>
      ))}
      {evento.titularAlias && <p className="nc-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="nc-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="nc-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <div className="nc-talles">
          <h3 className="nc-talles__titulo">{textos.talles}</h3>
          <dl>
            {talles.map(([nombre, valor]) => (
              <div key={nombre}>
                <dt className="nc-etiqueta">{nombre}</dt>
                <dd className="nc-valor">{valor}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      {funciones?.regaloDinero && <RegaloDinero evento={evento} tema={tema} funciones={funciones} />}
    </Seccion>
  )
}
