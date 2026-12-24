import { linkCalendario } from '../../../logica/calendario.js'
import { Sueltos } from './Adorno.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde es la fiesta?": el salón, la dirección, el horario de inicio a fin y el botón "Ver en el mapa". Un cielo de acuarela suave
// (acuarela-cielo, multiply) va detrás del título.
// Un solo lugar (en infantil la ceremonia repite a la recepción). "Hora de retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  // Con funciones.calendario (Premium y Pro): botón "Agendar" junto a "Ver en el mapa"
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
    <Seccion funciones={funciones} clase="oa-lugar" id="oa-lugar">
      <span className="oa-cielo" aria-hidden="true" />
      <Sueltos piezas={[['estrella2', 6], ['estrella8', 4]]} assets={assets} clase="oa-sueltos--der" />
      <h2 className="oa-titulo">{textos.lugar}</h2>
      <p className="oa-dato-lugar">{recepcion.lugar}</p>
      <p className="oa-texto">
        {recepcion.direccion}
        {recepcion.localidad && (
          <>
            <br />
            {recepcion.localidad}
          </>
        )}
      </p>
      <p className="oa-dato-grande">{horario}</p>
      {evento.horaRetiro && <p className="oa-nota">{textos.retiro.replace('{hora}', horaCorta(evento.horaRetiro))}</p>}
      <div className="oa-botones oa-botones--fila">
        <a className="oa-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
          {textos.verUbicacion}
        </a>
        {agenda && (
          <a className="oa-boton oa-boton--borde" href={agenda} {...externo} aria-label={`${textos.agendar} (se abre en una pestaña nueva)`}>
            {textos.agendarCorto}
          </a>
        )}
      </div>
    </Seccion>
  )
}
