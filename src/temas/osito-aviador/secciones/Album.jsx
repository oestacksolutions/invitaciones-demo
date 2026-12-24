import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Album({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="oa-album" titulo={tema.textos.album} />
}
