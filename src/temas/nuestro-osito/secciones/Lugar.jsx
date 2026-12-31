import { linkCalendario } from '../../../logica/calendario.js'
import { fechaLarga } from '../../../logica/fechas.js'
import { GlobitoChico } from '../Tarjeta.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde y cuándo?": bloques "dato | detalle" separados por la línea vertical fina (fecha, horario, retiro y dirección) y el botón píldora
// "VER EN EL MAPA" (con funciones.calendario, Premium y Pro, y "AGENDAR", píldora con borde, al lado). Un solo lugar (en infantil la ceremonia repite a la recepción). "Retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema, funciones }) {
  const { textos } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  const filas = [
    [textos.fecha, fechaLarga(evento.fecha)],
    [textos.horarioEtiqueta, horario],
    evento.horaRetiro && [textos.retiroEtiqueta, `${horaCorta(evento.horaRetiro)} h`],
    [textos.direccion, [recepcion.lugar, recepcion.direccion, recepcion.localidad].filter(Boolean)],
  ].filter(Boolean)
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
    <Seccion funciones={funciones} clase="os-lugar" id="os-lugar">
      <GlobitoChico tema={tema} foto="foto2" />
      <h2 className="os-titulo-seccion" data-aparece>{textos.lugar}</h2>
      <dl className="os-filas">
        {filas.map(([dato, detalle]) => (
          <div key={dato} className="os-fila" data-aparece>
            <dt className="os-fila__dato">{dato}</dt>
            <dd className="os-fila__detalle">{Array.isArray(detalle) ? detalle.map((linea) => <span key={linea}>{linea}</span>) : detalle}</dd>
          </div>
        ))}
      </dl>
      <div className="os-botones" data-aparece>
        <a className="os-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
          {textos.verUbicacion}
        </a>
        {agenda && (
          <a className="os-boton os-boton--borde" href={agenda} {...externo} aria-label={`${textos.agendar} (se abre en una pestaña nueva)`}>
            {textos.agendarCorto}
          </a>
        )}
      </div>
    </Seccion>
  )
}
