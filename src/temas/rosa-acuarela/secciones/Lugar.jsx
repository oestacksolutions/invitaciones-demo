import { linkCalendario } from '../../../logica/calendario.js'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde es?": el salón, la dirección, el horario de inicio a fin y el botón píldora "VER UBICACIÓN".
// Un solo lugar (en infantil la ceremonia repite a la recepción). "Hora de retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  // Con funciones.calendario (Premium y Pro): botón "Agendar" junto a "Ver ubicación"
  const agenda = funciones?.calendario
    ? linkCalendario({
        titulo: `Cumple de ${evento.nombres[0]}`,
        fecha: evento.fecha,
        horaInicio: recepcion.hora,
        horaFin: evento.finFiesta ?? recepcion.hora,
        lugar: [recepcion.lugar, recepcion.direccion, recepcion.localidad].filter(Boolean).join(', '),
      })
    : null
  return (
    <Seccion funciones={funciones} clase="ra-lugar" id="ra-lugar">
      <Titulo assets={assets}>{textos.lugar}</Titulo>
      <p className="ra-dato-lugar">{recepcion.lugar}</p>
      <p className="ra-texto">
        {recepcion.direccion}
        {recepcion.localidad && (
          <>
            <br />
            {recepcion.localidad}
          </>
        )}
      </p>
      <p className="ra-dato-grande">{horario}</p>
      {evento.horaRetiro && <p className="ra-nota">{textos.retiro.replace('{hora}', horaCorta(evento.horaRetiro))}</p>}
      <div className="ra-botones">
        <a className="ra-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
          {textos.verUbicacion}
        </a>
        {agenda && (
          <a className="ra-boton ra-boton--borde" href={agenda} {...externo} aria-label={`${textos.agendar} (se abre en una pestaña nueva)`}>
            {textos.agendarCorto}
          </a>
        )}
      </div>
    </Seccion>
  )
}
