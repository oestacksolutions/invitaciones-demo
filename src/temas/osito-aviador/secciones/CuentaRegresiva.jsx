import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function CuentaRegresiva({ tema, funciones }) {
  return <Esqueleto funciones={funciones} id="oa-cuenta" titulo={tema.textos.cuentaFrase} />
}
