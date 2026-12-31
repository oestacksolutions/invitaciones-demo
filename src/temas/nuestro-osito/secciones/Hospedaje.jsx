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

// "Para los papás" (Pro): bloques "ícono | texto" separados por la línea vertical fina: el ícono de línea fina beige a la izquierda y, a la
// derecha, el servicio en mayúsculas chicas, su distancia, el texto y, si hay dirección, "VER MAPA". Datos: evento.hospedaje.
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion funciones={funciones} clase="os-hospedaje" id="os-hospedaje">
      <h2 className="os-titulo-seccion">{textos.hospedaje}</h2>
      <p className="os-texto">{textos.hospedajeTexto}</p>
      <ul className="os-filas os-papas">
        {(evento.hospedaje ?? []).map((h) => (
          <li key={h.nombre} className="os-fila" data-aparece>
            <div className="os-fila__dato os-papas__icono">
              <IconoAnimado icono={iconoDe(h)} funciones={funciones} />
            </div>
            <div className="os-fila__detalle">
              <h3 className="os-papas__nombre">{h.nombre}</h3>
              {h.distancia && <p className="os-papas__distancia">{h.distancia}</p>}
              <p className="os-papas__texto">{h.texto ?? h.detalle}</p>
              {h.mapsUrl && (
                <a className="os-boton os-boton--borde os-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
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
