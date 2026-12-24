// Título de sección en Allura, acompañado de la rama fina (a los dos lados, la derecha espejada), solo a la derecha (lado="der") o sin ramas (lado="ninguno").
// Las ramas son adornos (aria-hidden); el nombre accesible es el texto. Hijos opcionales (corazón, corona) van después del texto.
import { DIMENSIONES } from '../composicion.js'

export default function Titulo({ assets, children, lado = 'ambos', adorno = 'ramaFina', id }) {
  const rama = assets[adorno]
  const lateral = (pos) => (rama ? <img className={`ra-titulo__rama ra-titulo__rama--${pos}${adorno === 'ramasPar' ? ' ra-titulo__rama--par' : ''}`} src={rama} alt="" width={DIMENSIONES[adorno][0]} height={DIMENSIONES[adorno][1]} aria-hidden="true" data-aparece decoding="async" /> : null)
  return (
    <h2 className="ra-titulo" id={id}>
      {lado === 'ambos' && lateral('izq')}
      <span className="ra-titulo__texto">{children}</span>
      {lado !== 'ninguno' && lateral('der')}
    </h2>
  )
}
