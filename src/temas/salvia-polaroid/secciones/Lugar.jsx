import { linkCalendario } from '../../../logica/calendario.js'
import Adorno from './Adorno.jsx'
import { Flecha, IconoMapa } from './Iconos.jsx'
import { IconoMapaTraza } from './IconosLinea.jsx'
import Seccion from './Seccion.jsx'

// Tarjeta blanca con borde fino y el moño arriba a la derecha; encimado abajo, el círculo salvia oscuro que abre el mapa
// (con una flechita dibujada a mano). Con ceremonia y fiesta en lugares distintos, dos tarjetas.
export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento
  const [na, nb] = evento.nombres
  // Con funciones.calendario: un solo evento (de la ceremonia al cierre de la fiesta)
  const agenda = funciones?.calendario
    ? linkCalendario({
        titulo: `Boda de ${na} y ${nb}`,
        fecha: evento.fecha,
        horaInicio: ceremonia.hora,
        horaFin: evento.finFiesta,
        lugar: [recepcion.lugar, recepcion.direccion, recepcion.localidad].filter(Boolean).join(', '),
      })
    : null
  const animado = Boolean(funciones?.iconosAnimados)
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const bloques = mismoLugar
    ? [{ clave: 'ubicacion', lugar: recepcion }]
    : [
        { clave: 'ceremonia', lugar: ceremonia, hora: true },
        { clave: 'recepcion', lugar: recepcion, hora: true },
      ]

  return (
    <Seccion clase="sp-lugar" id="sp-lugar" funciones={funciones}>
      <h2 className="sp-solo-lector">{textos.lugar}</h2>
      {bloques.map(({ clave, lugar, hora }, i) => (
        <div key={clave} className="sp-lugar__bloque">
          <div className="sp-lugar__tarjeta" data-aparece>
            <p className="sp-lugar__titulo" aria-hidden="true">
              {mismoLugar ? textos.lugar : textos[clave]}
            </p>
            <p className="sp-lugar__nombre">{lugar.lugar}</p>
            <p className="sp-lugar__direccion">{lugar.direccion}</p>
            {lugar.localidad && <p className="sp-lugar__direccion">{lugar.localidad}</p>}
            {hora && <p className="sp-lugar__hora">{lugar.hora} hs</p>}
            {agenda && i === 0 && (
              <a className="sp-boton sp-boton--pildora" href={agenda} target="_blank" rel="noopener noreferrer" aria-label={`${textos.agendar} (se abre en una pestaña nueva)`}>
                {textos.agendar}
              </a>
            )}
          </div>
          {i === 0 && <Adorno recorte="mono" assets={assets} clase="sp-adorno--mono" />}
          <a className={`sp-lugar__mapa${animado ? ' sp-latido' : ''}`} data-aparece={animado ? '' : undefined} href={lugar.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.recorrido}: ${lugar.lugar} (se abre en una pestaña nueva)`}>
            {animado ? <IconoMapaTraza /> : <IconoMapa />}
            <span>{textos.recorrido}</span>
          </a>
          <Flecha className="sp-lugar__flecha" />
        </div>
      ))}
    </Seccion>
  )
}
