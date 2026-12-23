import Seccion from './Seccion.jsx'

// Marcador de las secciones de Premium y Pro que todavía no se construyeron: solo el título (se reemplaza en sus tareas).
export default function Esqueleto({ id, titulo, funciones }) {
  return (
    <Seccion id={id} funciones={funciones}>
      <h2 className="nc-titulo">{titulo}</h2>
    </Seccion>
  )
}
