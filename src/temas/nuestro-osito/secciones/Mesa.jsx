import { useMesa } from '../../../comun/useMesa.js'
import { IconoMesa } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// "Tu mesa" (Pro): buscador y el número de mesa grande en Cormorant, con la línea vertical fina y "mesa" al lado. Con ?i=CODIGO ya aparece
// la del invitado. Una mesa con nombre propio se muestra entera, en Alex Brush.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos } = tema
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion funciones={funciones} clase="os-mesa" id="os-mesa">
      <IconoAnimado icono={IconoMesa} funciones={funciones} />
      <h2 className="os-titulo-seccion">{textos.mesa}</h2>
      <p className="os-texto">{textos.mesaTexto}</p>
      <form className="os-campo os-mesa__form" onSubmit={(e) => e.preventDefault()}>
        <label className="os-solo-lector" htmlFor="os-mesa-nombre">
          Tu nombre
        </label>
        <input id="os-mesa-nombre" className="os-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="os-mesa-resultado" />
      </form>
      <div id="os-mesa-resultado" className="os-mesa__resultado" aria-live="polite">
        {estado === 'mesa' &&
          (numero ? (
            <div className="os-mesa__numero" key={mesa}>
              <b className="os-mesa__n">{numero}</b>
              <span className="os-mesa__linea" aria-hidden="true" />
              <span className="os-mesa__rotulo">{textos.mesaRotulo}</span>
              <span className="os-solo-lector">Mesa {numero}</span>
            </div>
          ) : (
            <p className="os-mesa__nombre">{mesa}</p>
          ))}
        {estado === 'mesa' && ubicacion && <p className="os-nota">{ubicacion}</p>}
        {estado === 'sin-asignar' && <p className="os-nota">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
        {estado === 'no-encontrado' && <p className="os-nota">No te encontramos, revisá cómo lo escribiste.</p>}
      </div>
    </Seccion>
  )
}
