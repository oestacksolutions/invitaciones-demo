import Esqueleto from './Esqueleto.jsx'

// Marcador (Premium/Pro): solo el título.
export default function CuentaRegresiva({ tema }) {
  return <Esqueleto id="nc-cuenta" titulo={tema.textos.cuentaFrase} />
}
