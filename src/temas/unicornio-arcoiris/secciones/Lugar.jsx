import { fechaLarga } from '../../../logica/fechas.js'
import Adorno from './Adorno.jsx'
import { horaCorta } from './hora.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// "¿Dónde y cuándo?": día y fecha, horario de inicio a fin, salón, dirección y el botón "Ver ubicación".
// Un solo lugar (en infantil la ceremonia repite a la recepción). "Hora de retiro" solo si evento.horaRetiro existe.
export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { recepcion } = evento
  const horario = evento.finFiesta ? textos.horario.replace('{desde}', horaCorta(recepcion.hora)).replace('{hasta}', horaCorta(evento.finFiesta)) : `${horaCorta(recepcion.hora)} h`
  return (
    <Seccion funciones={funciones} clase="ua-lugar" id="ua-lugar">
      <Adorno recorte="globoSolo" assets={assets} clase="ua-adorno--der" ancho={14} />
      <h2 className="ua-titulo">{textos.lugar}</h2>
      <p className="ua-dato-grande ua-dato-grande--fecha">{fechaLarga(evento.fecha)}</p>
      <p className="ua-dato-grande">{horario}</p>
      {evento.horaRetiro && <p className="ua-nota">{textos.retiro.replace('{hora}', horaCorta(evento.horaRetiro))}</p>}
      <p className="ua-dato-lugar">{recepcion.lugar}</p>
      <p className="ua-texto">
        {recepcion.direccion}
        {recepcion.localidad && (
          <>
            <br />
            {recepcion.localidad}
          </>
        )}
      </p>
      <div className="ua-botones">
        <a className="ua-boton" href={recepcion.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${recepcion.lugar} (se abre en una pestaña nueva)`}>
          {textos.verUbicacion}
        </a>
      </div>
    </Seccion>
  )
}
