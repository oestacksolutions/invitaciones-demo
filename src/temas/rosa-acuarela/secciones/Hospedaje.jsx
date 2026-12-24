import { IconoAuto, IconoCambiador, IconoSillon } from './Iconos.jsx'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Ícono según el servicio (el primero que coincide); si ninguno, el sillón
const ICONOS = [
  [/estacion|cochera|auto/i, IconoAuto],
  [/cambiador|pa[ñn]al/i, IconoCambiador],
  [/descanso|sill[oó]n|lactancia|rinc[oó]n/i, IconoSillon],
]
const iconoDe = (h) => ICONOS.find(([re]) => re.test(`${h.nombre} ${h.detalle ?? ''}`))?.[1] ?? IconoSillon

// "Para los papás" (Pro): tarjetas papel con borde rosa suave y, arriba, un círculo de rosa viejo con un ícono blanco de línea fina (igual que
// los del itinerario), el servicio, su texto y, si hay dirección, "VER MAPA". Los datos son evento.hospedaje (nombre, distancia, texto, mapsUrl).
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const animado = Boolean(funciones?.iconosAnimados)
  return (
    <Seccion funciones={funciones} clase="ra-hospedaje" id="ra-hospedaje">
      <Titulo assets={assets}>{textos.hospedaje}</Titulo>
      <p className="ra-texto">{textos.hospedajeTexto}</p>
      <ul className="ra-papas">
        {(evento.hospedaje ?? []).map((h) => {
          const Icono = iconoDe(h)
          return (
            <li key={h.nombre} className="ra-papas__tarjeta" data-aparece>
              <span className={`ra-prog__circulo ra-papas__circulo${animado ? ' ra-latido' : ''}`} aria-hidden="true">
                <Icono />
              </span>
              <h3 className="ra-papas__nombre">{h.nombre}</h3>
              {h.distancia && <p className="ra-etiqueta">{h.distancia}</p>}
              <p className="ra-papas__texto">{h.texto ?? h.detalle}</p>
              {h.mapsUrl && (
                <a className="ra-boton ra-boton--chico" href={h.mapsUrl} {...externo} aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                  {textos.verMapa}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </Seccion>
  )
}
