import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// Cuenta regresiva hasta la ceremonia: la frase en cursiva y los números grandes separados por ":" con su etiqueta debajo
export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const { textos } = tema
  const unidades = [
    ['Días', dias],
    ['Horas', horas],
    ['Minutos', minutos],
    ['Segundos', segundos],
  ].map(([nombre, valor]) => [nombre, String(valor).padStart(2, '0')])

  return (
    <Seccion clase="sp-cuenta" id="sp-cuenta" funciones={funciones}>
      <p className="sp-cuenta__frase">{llego ? textos.cuentaLlego : textos.cuentaFrase}</p>
      {!llego && (
        <div className="sp-cuenta__numeros" role="timer" aria-live="off" aria-label="Tiempo que falta para la boda">
          {unidades.map(([nombre, valor], i) => (
            <div key={nombre} className="sp-cuenta__unidad">
              {i > 0 && (
                <span className="sp-cuenta__dos" aria-hidden="true">
                  :
                </span>
              )}
              <div>
                {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                {nombre === 'Segundos' ? <b key={valor} className="sp-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
                <span>{nombre}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="sp-solo-lector">
        La boda es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Seccion>
  )
}
