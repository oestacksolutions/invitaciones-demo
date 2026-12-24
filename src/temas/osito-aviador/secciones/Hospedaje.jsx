import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Hospedaje({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="oa-hospedaje" titulo={tema.textos.hospedaje} />
}
