import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Hospedaje({ tema }) {
  return <Esqueleto id="nc-hospedaje" titulo={tema.textos.hospedaje} />
}
