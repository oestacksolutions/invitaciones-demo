import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa dentro de una nube de CSS. Con ?i=CODIGO ya aparece la del invitado.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande dentro de la nube; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="nc-mesa" id="nc-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="nc-titulo">{textos.mesa}</h2>
      <p className="nc-texto">{textos.mesaTexto}</p>
      <form className="nc-campo nc-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="nc-solo-lector" htmlFor="nc-mesa-nombre">
          Tu nombre
        </label>
        <input id="nc-mesa-nombre" className="nc-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="nc-mesa-resultado" />
      </form>
      <div id="nc-mesa-resultado" className="nc-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="nc-nube nc-nube--mesa" key={mesa}>
              <span className="nc-nube__disco">
                <span className="nc-nube__rotulo">Mesa</span>
                <b className="nc-mesa__num">{numero}</b>
              </span>
            </div>
          ) : (
            <p className="nc-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="nc-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="nc-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="nc-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
