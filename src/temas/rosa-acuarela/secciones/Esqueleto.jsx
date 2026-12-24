import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

// Marcador de las secciones de Premium y Pro que todavía no se construyeron: solo el título (se reemplaza en sus tareas).
export default function Esqueleto({ id, titulo, tema }) {
  return (
    <Seccion id={id}>
      <Titulo assets={tema.assets}>{titulo}</Titulo>
    </Seccion>
  )
}
