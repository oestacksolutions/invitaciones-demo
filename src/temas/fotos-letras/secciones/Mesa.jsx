import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa grande en Lora rosa, con la línea vertical fina y "mesa" al lado. Con ?i=CODIGO ya aparece
// la del invitado. Una mesa con nombre propio se muestra entera, en Dancing Script.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="fl-mesa" id="fl-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="fl-titulo">{textos.mesa}</h2>
      <p className="fl-texto">{textos.mesaTexto}</p>
      <form className="fl-campo fl-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="fl-solo-lector" htmlFor="fl-mesa-nombre">
          Tu nombre
        </label>
        <input id="fl-mesa-nombre" className="fl-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="fl-mesa-resultado" />
      </form>
      <div id="fl-mesa-resultado" className="fl-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="fl-mesa__numero" key={mesa}>
              <b className="fl-mesa__n">{numero}</b>
              <span className="fl-mesa__linea" aria-hidden="true" />
              <span className="fl-mesa__rotulo">{textos.mesaRotulo}</span>
              <span className="fl-solo-lector">Mesa {numero}</span>
            </div>
          ) : (
            <p className="fl-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="fl-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="fl-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="fl-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
