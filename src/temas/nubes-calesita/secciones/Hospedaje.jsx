import { IconoAuto, IconoCambiador, IconoSillon } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Ícono según el servicio (el primero que coincide); si ninguno, el sillón
const ICONOS = [
  [/estacion|cochera|auto/i, IconoAuto],
  [/cambiador|pa[ñn]al/i, IconoCambiador],
  [/descanso|sill[oó]n|lactancia|rinc[oó]n/i, IconoSillon],
]
const iconoDe = (h) => ICONOS.find(([re]) => re.test(`${h.nombre} ${h.detalle ?? ''}`))?.[1] ?? IconoSillon

// "Para los papás" (Pro): tarjetas crema con un ícono de línea fina, el servicio, su texto y, si hay dirección, "VER MAPA".
// Los datos son evento.hospedaje (nombre, distancia, texto, mapsUrl).
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion funciones={funciones} clase="nc-hospedaje" id="nc-hospedaje">
      <h2 className="nc-titulo">{textos.hospedaje}</h2>
      <p className="nc-texto">{textos.hospedajeTexto}</p>
      <ul className="nc-papas">
        {(evento.hospedaje ?? []).map((h) => (
          <li key={h.nombre} className="nc-papas__tarjeta" data-aparece>
            <IconoAnimado icono={iconoDe(h)} funciones={funciones} />
            <h3 className="nc-papas__nombre">{h.nombre}</h3>
            {h.distancia && <p className="nc-etiqueta nc-papas__distancia">{h.distancia}</p>}
            <p className="nc-papas__texto">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="nc-boton nc-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
