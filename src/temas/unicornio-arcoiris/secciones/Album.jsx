import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Album({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="ua-album" titulo={tema.textos.album} />
}
