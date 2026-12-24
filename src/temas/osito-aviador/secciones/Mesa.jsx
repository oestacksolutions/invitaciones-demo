import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa dentro de una nube de CSS. Con ?i=CODIGO ya aparece la del invitado.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande en la tarjeta; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="oa-mesa" id="oa-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="oa-titulo">{textos.mesa}</h2>
      <p className="oa-texto">{textos.mesaTexto}</p>
      <form className="oa-campo oa-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="oa-solo-lector" htmlFor="oa-mesa-nombre">
          Tu nombre
        </label>
        <input id="oa-mesa-nombre" className="oa-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="oa-mesa-resultado" />
      </form>
      <div id="oa-mesa-resultado" className="oa-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="oa-nube oa-nube--mesa" key={mesa}>
              <span className="oa-nube__rotulo">Mesa</span>
              <b className="oa-mesa__num">{numero}</b>
            </div>
          ) : (
            <p className="oa-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="oa-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="oa-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="oa-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
