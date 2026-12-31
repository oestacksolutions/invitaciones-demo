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

// "Para los papás" (Pro): bloques "ícono | texto" separados por la línea vertical fina: el ícono de línea fina rosa a la izquierda y, a la
// derecha, el servicio en mayúsculas chicas, su distancia, el texto y, si hay dirección, "VER MAPA". Datos: evento.hospedaje.
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion funciones={funciones} clase="fl-hospedaje" id="fl-hospedaje">
      <h2 className="fl-titulo">{textos.hospedaje}</h2>
      <p className="fl-texto">{textos.hospedajeTexto}</p>
      <ul className="fl-filas fl-papas">
        {(evento.hospedaje ?? []).map((h) => (
          <li key={h.nombre} className="fl-fila" data-aparece>
            <div className="fl-fila__dato fl-papas__icono">
              <IconoAnimado icono={iconoDe(h)} funciones={funciones} />
            </div>
            <div className="fl-fila__detalle">
              <h3 className="fl-papas__nombre">{h.nombre}</h3>
              {h.distancia && <p className="fl-papas__distancia">{h.distancia}</p>}
              <p className="fl-papas__texto">{h.texto ?? h.detalle}</p>
              {h.mapsUrl && (
                <a className="fl-boton fl-boton--borde fl-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                  {textos.verMapa}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
