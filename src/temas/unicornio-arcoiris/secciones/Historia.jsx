import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function Historia({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="ua-historia" titulo={tema.textos.historia} />
}
