import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

// "Dress code": el título con la rama fina a la derecha, "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y los 4
// círculos de la paleta (rosa, durazno, salvia y lila) sobre una franja de mancha-crema muy suave. Sin íconos; los nombres de los
// colores quedan para lectores de pantalla.
export default function Dresscode({ evento, tema }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion clase="ra-dresscode" id="ra-dresscode">
      {assets.manchaCrema && <span className="ra-franja" style={{ backgroundImage: `url(${assets.manchaCrema})` }} aria-hidden="true" />}
      <Titulo assets={assets} lado="der">
        {textos.vestimenta}
      </Titulo>
      <p className="ra-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      <ul className="ra-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable}>
            <span className="ra-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="ra-solo-lector">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
