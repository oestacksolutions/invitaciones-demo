import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Album({ tema }) {
  return <Esqueleto id="nc-album" titulo={tema.textos.album} />
}
