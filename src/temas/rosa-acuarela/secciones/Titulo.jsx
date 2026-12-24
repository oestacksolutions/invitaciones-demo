// Título de sección en Allura, acompañado de la rama fina (a los dos lados, la derecha espejada), solo a la derecha (lado="der") o sin ramas (lado="ninguno").
// Las ramas son adornos (aria-hidden); el nombre accesible es el texto. Hijos opcionales (corazón, corona) van después del texto.
export default function Titulo({ assets, children, lado = 'ambos', adorno = 'ramaFina', id }) {
  const rama = assets[adorno]
  const lateral = (pos) => (rama ? <img className={`ra-titulo__rama ra-titulo__rama--${pos}`} src={rama} alt="" width="300" height="503" aria-hidden="true" decoding="async" /> : null)
  return (
    <h2 className="ra-titulo" id={id}>
      {lado === 'ambos' && lateral('izq')}
      <span className="ra-titulo__texto">{children}</span>
      {lado !== 'ninguno' && lateral('der')}
    </h2>
  )
}
