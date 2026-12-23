import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Mesa({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="ua-mesa" titulo={tema.textos.mesa} />
}
