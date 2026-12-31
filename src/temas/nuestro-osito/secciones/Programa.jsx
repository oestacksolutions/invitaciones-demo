import Seccion from './Seccion.jsx'

// "Así va a ser la fiesta": el programa como un hilo vertical con un globito redondo beige en cada hora (la hora adentro, en Cormorant) y,
// al lado, el título en mayúsculas chicas y la descripción. Hasta 6 ítems (evento.programa: hora, texto y descripcion). Con
// funciones.animaciones cada ítem entra con un fundido y una leve subida, en orden.
export default function Programa({ evento, tema, funciones }) {
  const { textos } = tema
  const items = (evento.programa ?? []).slice(0, 6)
  return (
    <Seccion funciones={funciones} clase="os-programa" id="os-programa">
      <h2 className="os-titulo-seccion" data-aparece>
        {textos.programa}
      </h2>
      <ol className="os-prog">
        {items.map((item) => (
          <li key={`${item.hora}-${item.texto}`} className="os-prog__item" data-aparece>
            <span className="os-prog__globo">{item.hora}</span>
            <div className="os-prog__texto">
              <p className="os-prog__titulo">{item.texto}</p>
              {item.descripcion && <p className="os-prog__desc">{item.descripcion}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Seccion>
  )
}
