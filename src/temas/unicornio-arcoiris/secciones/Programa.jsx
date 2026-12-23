import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Programa({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="ua-programa" titulo={tema.textos.programa} />
}
