import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Hospedaje({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="nc-hospedaje" titulo={tema.textos.hospedaje} />
}
