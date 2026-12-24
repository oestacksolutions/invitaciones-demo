import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa dentro de un círculo rosa pastel con borde rosa, como el sello. Con ?i=CODIGO ya aparece la del invitado.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos, assets } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande en el círculo; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="ra-mesa" id="ra-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <Titulo assets={assets}>{textos.mesa}</Titulo>
      <p className="ra-texto">{textos.mesaTexto}</p>
      <form className="ra-campo ra-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="ra-solo-lector" htmlFor="ra-mesa-nombre">
          Tu nombre
        </label>
        <input id="ra-mesa-nombre" className="ra-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="ra-mesa-resultado" />
      </form>
      <div id="ra-mesa-resultado" className="ra-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="ra-sello-redondo ra-sello-redondo--mesa" key={mesa}>
              <span className="ra-sello-redondo__rotulo">Mesa</span>
              <b className="ra-sello-redondo__num">{numero}</b>
            </div>
          ) : (
            <p className="ra-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="ra-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="ra-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="ra-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
