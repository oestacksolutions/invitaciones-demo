import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import { Corazon } from './Iconos.jsx'
import Seccion from './Seccion.jsx'
import Titulo from './Titulo.jsx'

// "Cuenta regresiva": el título en Allura con las ramas-par a los costados y, en un recuadro rosa pastel de bordes redondeados, DÍAS : HS :
// MIN : SEG con los números grandes en Cormorant marrón, la unidad debajo y un corazoncito abajo. Cuenta hasta el inicio de la fiesta
// (evento.recepcion.hora). Con funciones.animaciones los segundos entran desvanecidos en cada cambio.
export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.recepcion.hora, evento.huso))
  const { textos, assets } = tema
  const unidades = [
    ['Días', textos.cuentaDias, dias],
    ['Horas', textos.cuentaHoras, horas],
    ['Minutos', textos.cuentaMinutos, minutos],
    ['Segundos', textos.cuentaSegundos, segundos],
  ].map(([nombre, corto, valor]) => [nombre, corto, String(valor).padStart(2, '0')])

  return (
    <Seccion funciones={funciones} clase="ra-cuenta" id="ra-cuenta">
      <Titulo assets={assets} adorno="ramasPar">
        {textos.cuentaTitulo}
      </Titulo>
      <div className="ra-cuenta__caja" data-aparece>
        {llego ? (
          <p className="ra-cuenta__llego">{textos.cuentaLlego}</p>
        ) : (
          <div className="ra-cuenta__fila" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
            {unidades.map(([nombre, corto, valor], i) => (
              <div key={nombre} className="ra-cuenta__unidad">
                {i > 0 && (
                  <span className="ra-cuenta__dos" aria-hidden="true">
                    :
                  </span>
                )}
                <span className="ra-cuenta__numero">
                  {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                  {nombre === 'Segundos' ? <b key={valor} className="ra-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
                </span>
                <span className="ra-cuenta__etiqueta" aria-hidden="true">
                  {corto}
                </span>
                <span className="ra-solo-lector">{nombre}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      <Corazon className="ra-cuenta__corazon" />
      <p className="ra-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.recepcion.hora}.
      </p>
    </Seccion>
  )
}
