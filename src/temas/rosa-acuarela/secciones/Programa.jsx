import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Programa({ tema }) {
  return <Esqueleto id="ra-programa" titulo={tema.textos.programa} tema={tema} />
}
