import { useCopiar } from '../../../comun/useCopiar.js'
import { GlobitoChico } from '../Tarjeta.jsx'
import { IconoNotas } from './Iconos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerle un regalo": alias y CBU en bloques "dato | detalle" con "COPIAR" (píldora con borde) y "Sus talles" (evento.talles:
// ropa y calzado). Pro (funciones.regaloDinero): la alcancía con montos en globitos, antes de los talles. Con funciones.enlaces (Premium y Pro) y evento.playlist, "Las canciones de Benja" con el botón para sumar canciones.
export default function Regalos({ evento, tema, funciones }) {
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
    <Seccion funciones={funciones} clase="os-regalos" id="os-regalos">
      <GlobitoChico tema={tema} foto="foto3" />
      <h2 className="os-titulo-seccion" data-aparece>{textos.regalos}</h2>
      {evento.fraseRegalos && <p className="os-texto" data-aparece>{evento.fraseRegalos}</p>}
      <dl className="os-filas">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="os-fila" data-aparece>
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
      {funciones?.regaloDinero && <RegaloDinero evento={evento} tema={tema} funciones={funciones} />}
      {talles.length > 0 && (
        <>
          <h3 className="os-subtitulo">{textos.talles}</h3>
          <dl className="os-filas">
            {talles.map(([nombre, valor]) => (
              <div key={nombre} className="os-fila" data-aparece>
                <dt className="os-fila__dato">{nombre}</dt>
                <dd className="os-fila__detalle">{valor}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {funciones?.enlaces && evento.playlist && (
        <div className="os-playlist" data-aparece>
          <IconoNotas className="os-playlist__icono" />
          <h3 className="os-subtitulo">{textos.playlist.replace('{nombre}', evento.nombres[0])}</h3>
          <p className="os-texto">{textos.playlistTexto}</p>
          <a className="os-boton os-boton--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
