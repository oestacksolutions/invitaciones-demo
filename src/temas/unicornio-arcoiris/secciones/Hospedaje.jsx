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
const PASTELES = ['rosa', 'celeste', 'lila', 'amarillo']
const iconoDe = (h) => ICONOS.find(([re]) => re.test(`${h.nombre} ${h.detalle ?? ''}`))?.[1] ?? IconoSillon

// "Para los papás" (Pro): tarjetas de papel con un ícono de línea fina sobre un disco pastel, el servicio, su texto y, si hay dirección, "VER MAPA".
// Los datos son evento.hospedaje (nombre, distancia, texto, mapsUrl).
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion funciones={funciones} clase="ua-hospedaje" id="ua-hospedaje">
      <h2 className="ua-titulo">{textos.hospedaje}</h2>
      <p className="ua-texto">{textos.hospedajeTexto}</p>
      <ul className="ua-papas">
        {(evento.hospedaje ?? []).map((h, i) => (
          <li key={h.nombre} className={`ua-papas__tarjeta ua-papas__tarjeta--${PASTELES[i % PASTELES.length]}`} data-aparece style={{ '--ua-turno': i }}>
            <IconoAnimado icono={iconoDe(h)} funciones={funciones} clase="ua-pro-icono--disco" />
            <h3 className="ua-papas__nombre">{h.nombre}</h3>
            {h.distancia && <p className="ua-etiqueta ua-papas__distancia">{h.distancia}</p>}
            <p className="ua-papas__texto">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="ua-boton ua-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
