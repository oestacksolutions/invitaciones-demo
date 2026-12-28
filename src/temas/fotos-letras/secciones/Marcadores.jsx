import Seccion from './Seccion.jsx'

// Secciones de Premium y Pro que todavía no se construyeron: solo el título (Estándar no las usa). Cada una pasa a tener su archivo.
const Marcador = (clave, id) =>
  function SeccionPendiente({ tema }) {
    return (
      <Seccion clase={`fl-${id}`} id={`fl-${id}`}>
        <h2 className="fl-titulo">{tema.textos[clave]}</h2>
      </Seccion>
    )
  }
export const CuentaRegresiva = Marcador('cuentaTitulo', 'cuenta')
export const Programa = Marcador('programa', 'programa')
export const Historia = Marcador('historia', 'galeria')
export const Hospedaje = Marcador('hospedaje', 'hospedaje')
export const Mesa = Marcador('mesa', 'mesa')
export const Album = Marcador('album', 'album')
