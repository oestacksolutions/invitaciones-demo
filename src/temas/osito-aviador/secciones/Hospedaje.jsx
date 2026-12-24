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

// "Para los papás" (Pro): tarjetas blancas con borde lavanda y un ícono de línea fina azul noche sobre un disco celeste, el servicio, su texto y, si hay dirección, "VER MAPA".
// Los datos son evento.hospedaje (nombre, distancia, texto, mapsUrl).
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion funciones={funciones} clase="oa-hospedaje" id="oa-hospedaje">
      <h2 className="oa-titulo">{textos.hospedaje}</h2>
      <p className="oa-texto">{textos.hospedajeTexto}</p>
      <ul className="oa-papas">
        {(evento.hospedaje ?? []).map((h, i) => (
          <li key={h.nombre} className={`oa-papas__tarjeta`} data-aparece style={{ '--oa-turno': i }}>
            <IconoAnimado icono={iconoDe(h)} funciones={funciones} clase="oa-pro-icono--disco" />
            <h3 className="oa-papas__nombre">{h.nombre}</h3>
            {h.distancia && <p className="oa-etiqueta oa-papas__distancia">{h.distancia}</p>}
            <p className="oa-papas__texto">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="oa-boton oa-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
