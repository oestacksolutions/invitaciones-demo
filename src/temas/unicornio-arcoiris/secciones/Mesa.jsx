import { useMesa } from '../../../comun/useMesa.js'
import { Recorte } from './Adorno.jsx'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa en una tarjetita de papel con la corona chica arriba. Con ?i=CODIGO ya aparece la del invitado.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos, assets } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande en la tarjeta; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="ua-mesa" id="ua-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="ua-titulo">{textos.mesa}</h2>
      <p className="ua-texto">{textos.mesaTexto}</p>
      <form className="ua-campo ua-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="ua-solo-lector" htmlFor="ua-mesa-nombre">
          Tu nombre
        </label>
        <input id="ua-mesa-nombre" className="ua-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="ua-mesa-resultado" />
      </form>
      <div id="ua-mesa-resultado" className="ua-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="ua-mesa-tarjeta" key={mesa}>
              <span className="ua-mesa-tarjeta__corona" aria-hidden="true">
                <Recorte recorte="corona" assets={assets} />
              </span>
              <span className="ua-mesa-tarjeta__rotulo">Mesa</span>
              <b className="ua-mesa__num">{numero}</b>
            </div>
          ) : (
            <p className="ua-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="ua-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="ua-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="ua-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
