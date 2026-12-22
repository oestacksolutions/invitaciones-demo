import IconoAnimado from './IconoAnimado.jsx'
import { IconoValija } from './IconosLinea.jsx'
import Seccion from './Seccion.jsx'

// Hospedaje (Pro): cajita salvia oscuro con las opciones cercanas, cada una con su mapa
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema
  return (
    <Seccion clase="sp-hospedaje" id="sp-hospedaje" funciones={funciones}>
      <div className="sp-caja sp-caja--hospedaje" data-aparece>
        <IconoAnimado icono={IconoValija} funciones={funciones} claro />
        <h2 className="sp-titulo-claro">{textos.hospedaje}</h2>
        <p className="sp-texto-claro">{textos.hospedajeTexto}</p>
        <ul className="sp-hospedaje__lista">
          {evento.hospedaje.map((h) => (
            <li key={h.nombre} data-aparece>
              <h3 className="sp-hospedaje__nombre">{h.nombre}</h3>
              {h.distancia && <p className="sp-hospedaje__distancia">{h.distancia}</p>}
              <p className="sp-hospedaje__nota">{h.texto ?? h.detalle}</p>
              {h.mapsUrl && (
                <a className="sp-boton sp-boton--chico" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                  {textos.verMapa}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </Seccion>
  )
}
