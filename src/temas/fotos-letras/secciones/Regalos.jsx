import { useCopiar } from '../../../comun/useCopiar.js'
import { FranjaChica } from '../Tarjeta.jsx'
import { IconoNotas } from './Iconos.jsx'
import RegaloDinero from './RegaloDinero.jsx'
import Seccion from './Seccion.jsx'

// "Si querés hacerme un regalo": alias y CBU en bloques "dato | detalle" con "COPIAR" (píldora con borde rosa viejo) y "Mis talles"
// (evento.talles: ropa y calzado). Con funciones.enlaces (Premium y Pro) y evento.playlist, "Las canciones de Isabella" con el botón para sumar canciones.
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
    <Seccion funciones={funciones} clase="fl-regalos" id="fl-regalos">
      <FranjaChica evento={evento} tema={tema} i={2} />
      <h2 className="fl-titulo">{textos.regalos}</h2>
      {evento.fraseRegalos && <p className="fl-texto">{evento.fraseRegalos}</p>}
      <dl className="fl-filas">
        {datos.map(([nombre, valor]) => (
          <div key={nombre} className="fl-fila" data-aparece>
            <dt className="fl-fila__dato">{nombre}</dt>
            <dd className="fl-fila__detalle">
              <span className="fl-valor">{valor}</span>
              <button type="button" className="fl-boton fl-boton--borde fl-boton--chico" onClick={() => copiar(nombre, valor)} aria-label={`${textos.copiar} ${nombre}`}>
                {aviso?.clave === nombre && aviso.ok ? textos.copiado : textos.copiar}
              </button>
            </dd>
          </div>
        ))}
      </dl>
      {evento.titularAlias && <p className="fl-nota">Titular: {evento.titularAlias}</p>}
      {aviso && !aviso.ok && <p className="fl-nota">No se pudo copiar: copialo a mano.</p>}
      <span className="fl-solo-lector" role="status">
        {aviso && (aviso.ok ? `${aviso.clave} copiado al portapapeles` : 'No se pudo copiar. Copialo a mano.')}
      </span>
      {talles.length > 0 && (
        <>
          <h3 className="fl-subtitulo">{textos.talles}</h3>
          <dl className="fl-filas">
            {talles.map(([nombre, valor]) => (
              <div key={nombre} className="fl-fila" data-aparece>
                <dt className="fl-fila__dato">{nombre}</dt>
                <dd className="fl-fila__detalle">{valor}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      {funciones?.regaloDinero && <RegaloDinero evento={evento} tema={tema} funciones={funciones} />}
      {funciones?.enlaces && evento.playlist && (
        <div className="fl-playlist">
          <IconoNotas className="fl-playlist__icono" />
          <h3 className="fl-subtitulo">{textos.playlist.replace('{nombre}', evento.nombres[0])}</h3>
          <p className="fl-texto">{textos.playlistTexto}</p>
          <a className="fl-boton fl-boton--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label={`${textos.sumarCancion} a la playlist (se abre en una pestaña nueva)`}>
            {textos.sumarCancion}
          </a>
        </div>
      )}
    </Seccion>
  )
}
