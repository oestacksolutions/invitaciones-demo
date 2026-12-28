import { fechaLarga } from '../../../logica/fechas.js'
import { FranjaChica } from '../Tarjeta.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde y cuándo?": bloques "dato | detalle" separados por la línea vertical fina (fecha, horario, retiro y dirección) y el botón píldora
// "VER UBICACIÓN". Un solo lugar (en infantil la ceremonia repite a la recepción). "Retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema }) {
  const { textos } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  const filas = [
    [textos.fecha, fechaLarga(evento.fecha)],
    [textos.horarioEtiqueta, horario],
    evento.horaRetiro && [textos.retiroEtiqueta, `${horaCorta(evento.horaRetiro)} h`],
    [textos.direccion, [recepcion.lugar, recepcion.direccion, recepcion.localidad].filter(Boolean)],
  ].filter(Boolean)
  return (
    <Seccion clase="fl-lugar" id="fl-lugar">
      <FranjaChica evento={evento} tema={tema} i={1} />
      <h2 className="fl-titulo">{textos.lugar}</h2>
      <dl className="fl-filas">
        {filas.map(([dato, detalle]) => (
          <div key={dato} className="fl-fila">
            <dt className="fl-fila__dato">{dato}</dt>
            <dd className="fl-fila__detalle">
              {Array.isArray(detalle) ? detalle.map((linea) => <span key={linea}>{linea}</span>) : detalle}
            </dd>
          </div>
        ))}
      </dl>
      <a className="fl-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
        {textos.verUbicacion}
      </a>
    </Seccion>
  )
}
