// Secciones de Premium y Pro sin diseñar todavía: solo el título, para que /premium y /pro no se rompan.
const crear = (titulo, id) =>
  function Pendiente() {
    return (
      <section className="sp-s sp-pendiente" id={`sp-${id}`}>
        <h2 className="sp-titulo">{titulo}</h2>
      </section>
    )
  }

export const CuentaRegresiva = crear('Cuenta regresiva', 'cuenta')
export const Programa = crear('Programa', 'programa')
export const Historia = crear('Historia', 'historia')
export const Hospedaje = crear('Hospedaje', 'hospedaje')
export const Mesa = crear('Tu mesa', 'mesa')
export const Album = crear('Álbum', 'album')
