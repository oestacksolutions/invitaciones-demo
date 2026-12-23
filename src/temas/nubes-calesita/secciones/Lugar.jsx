import { fechaLarga } from '../../../logica/fechas.js'
import Adorno from './Adorno.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde y cuándo?": día y fecha, horario de inicio a fin, salón, dirección y el botón "Ver ubicación".
// Un solo lugar (en infantil la ceremonia repite a la recepción). "Hora de retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema }) {
  const { textos, assets } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  return (
    <Seccion clase="nc-lugar" id="nc-lugar">
      <Adorno recorte="globo" assets={assets} clase="nc-adorno--der" ancho={17} />
      <h2 className="nc-titulo">{textos.lugar}</h2>
      <p className="nc-dato nc-dato--fecha">{fechaLarga(evento.fecha)}</p>
      <p className="nc-dato">{horario}</p>
      {evento.horaRetiro && <p className="nc-nota">{textos.retiro.replace('{hora}', horaCorta(evento.horaRetiro))}</p>}
      <p className="nc-dato nc-dato--lugar">{recepcion.lugar}</p>
      <p className="nc-texto">
        {recepcion.direccion}
        {recepcion.localidad && (
          <>
            <br />
            {recepcion.localidad}
          </>
        )}
      </p>
      <a className="nc-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
        {textos.verUbicacion}
      </a>
    </Seccion>
  )
}
