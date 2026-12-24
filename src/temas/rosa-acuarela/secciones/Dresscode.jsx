import { IconoVestido, IconoZapatitos } from './Iconos.jsx'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

// "Dress code": el título con la rama fina a la derecha, "Vení con tu color favorito" (evento.dressCode.descripcion, editable) y los 4
// círculos de la paleta (rosa, durazno, salvia y lila) sobre una franja de mancha-crema muy suave. Sin íconos; los nombres de los
// colores quedan para lectores de pantalla.
export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema
  return (
    <Seccion funciones={funciones} clase="ra-dresscode" id="ra-dresscode">
      {assets.manchaCrema && <span className="ra-franja" style={{ backgroundImage: `url(${assets.manchaCrema})` }} aria-hidden="true" data-aparece />}
      <Titulo assets={assets} lado="der">
        {textos.vestimenta}
      </Titulo>
      {funciones?.iconosDressCode ? (
        <div className="ra-vestir">
          <IconoVestido className="ra-icono--grande" />
          <p className="ra-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
          <IconoZapatitos className="ra-icono--grande" />
        </div>
      ) : (
        <p className="ra-texto">{evento.dressCode?.descripcion ?? textos.dressCodeTexto}</p>
      )}
      <ul className="ra-paleta" aria-label={textos.paleta}>
        {paletaDressCode.map(({ variable, nombre }) => (
          <li key={variable} data-aparece>
            <span className="ra-circulo" style={{ background: `var(${variable})` }} aria-hidden="true" />
            <span className="ra-solo-lector">{nombre}</span>
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
