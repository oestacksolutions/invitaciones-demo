import { useMesa } from '../../../comun/useMesa.js'
import Adorno from './Adorno.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import { IconoMesa } from './IconosLinea.jsx'
import Seccion from './Seccion.jsx'

// Buscador de mesa (Pro): tarjeta blanca con el moño arriba. Con ?i=CODIGO ya aparece la del invitado.
export default function Mesa({ evento, tema, funciones }) {
  const { nombre, setNombre, estado, mesa, ubicacion } = useMesa(evento)
  const { textos, assets } = tema
  // "Mesa 4" se muestra como "Mesa" chico y "4" grande; un nombre propio, entero
  const numero = /^Mesa\s+(\d+)$/i.exec(mesa ?? '')?.[1]

  return (
    <Seccion clase="sp-mesa" id="sp-mesa" funciones={funciones}>
      <div className="sp-mesa__tarjeta" data-aparece>
        <Adorno recorte="mono" assets={assets} clase="sp-adorno--mono-mesa" />
        <IconoAnimado icono={IconoMesa} funciones={funciones} />
        <h2 className="sp-titulo">{textos.mesa}</h2>
        <p className="sp-mesa__texto">{textos.mesaTexto}</p>
        <form className="sp-campo sp-mesa__form" onSubmit={(e) => e.preventDefault()}>
          <label className="sp-solo-lector" htmlFor="sp-mesa-nombre">
            Tu nombre
          </label>
          <input id="sp-mesa-nombre" className="sp-inp" type="text" autoComplete="off" placeholder="Tu nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-describedby="sp-mesa-resultado" />
        </form>
        <div id="sp-mesa-resultado" className="sp-mesa__resultado" aria-live="polite">
          {estado === 'mesa' && (
            <>
              {numero ? (
                <p className="sp-mesa__circulo" key={mesa}>
                  <span>Mesa</span>
                  <b className="sp-mesa__num">{numero}</b>
                </p>
              ) : (
                <p className="sp-mesa__nombre">{mesa}</p>
              )}
              {ubicacion && <p className="sp-mesa__ubicacion">{ubicacion}</p>}
            </>
          )}
          {estado === 'sin-asignar' && <p className="sp-mesa__aviso">Todavía no te asignamos mesa. ¡Pronto te avisamos!</p>}
          {estado === 'no-encontrado' && <p className="sp-mesa__aviso">No te encontramos, revisá cómo lo escribiste.</p>}
        </div>
      </div>
    </Seccion>
  )
}
