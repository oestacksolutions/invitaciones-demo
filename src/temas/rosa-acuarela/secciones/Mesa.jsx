import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Mesa({ tema }) {
  return <Esqueleto id="ra-mesa" titulo={tema.textos.mesa} tema={tema} />
}
