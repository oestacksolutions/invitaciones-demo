import { useCopiar } from '../../../comun/useCopiar.js'
import Adorno from './Adorno.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import { IconoRegalo } from './Iconos.jsx'
import { IconoRegaloTraza } from './IconosLinea.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// Regalos: cajita salvia oscuro con el ícono, el texto, el alias y el CBU (con "Copiar"); el ramillete apoyado en una esquina
export default function Regalos({ evento, tema, funciones }) {
  const { aviso, copiar } = useCopiar()
  const { textos, assets } = tema
  const datos = [
    ['Alias', evento.alias],
    ['CBU', evento.cbu],
  ].filter(([, valor]) => valor)

  return (
    <Seccion clase="sp-regalos" id="sp-regalos" funciones={funciones}>
      <div className="sp-caja sp-caja--regalos" data-aparece>
        <Adorno recorte="ramillete" assets={assets} clase="sp-adorno--ramillete-der" />
        {funciones?.iconosAnimados ? <IconoAnimado icono={IconoRegaloTraza} funciones={funciones} claro /> : <IconoRegalo className="sp-icono--claro" />}
        <h2 className="sp-titulo-claro">{textos.regalos}</h2>
        <p className="sp-texto-claro">{evento.fraseRegalos}</p>
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="sp-dato">
            <p className="sp-dato__nombre">{nombre}</p>
            <p className="sp-dato__valor">{valor}</p>
            <button type="button" className="sp-boton sp-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
              {aviso?.clave === nombre && aviso.ok ? '¡Copiado!' : textos.copiar}
            </button>
          </div>
        ))}
        {evento.titularAlias && <p className="sp-nota">Titular: {evento.titularAlias}</p>}
        {aviso && !aviso.ok && <p className="sp-nota">No se pudo copiar: copialo a mano.</p>}
        <span className="sp-solo-lector" role="status">
          {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
        </span>
        {funciones?.regaloDinero && <RegaloDinero evento={evento} texto={textos.regaloDinero} />}
      </div>
    </Seccion>
  )
}
