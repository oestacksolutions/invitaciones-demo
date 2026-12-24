import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Historia({ tema }) {
  return <Esqueleto id="ra-galeria" titulo={tema.textos.historia} tema={tema} />
}
