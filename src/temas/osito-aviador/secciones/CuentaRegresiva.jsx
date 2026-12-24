import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// "Para la fiesta faltan": DÍAS : HS : MIN : SEG con los números grandes en Cormorant azul noche, separados por ":" y la unidad
// debajo, sobre una franja de acuarela de cielo muy suave. Cuenta hasta el inicio de la fiesta (evento.ceremonia.hora).
export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.ceremonia.hora, evento.huso))
  const { textos } = tema
  const unidades = [
    ['Días', textos.cuentaDias, dias],
    ['Horas', textos.cuentaHoras, horas],
    ['Minutos', textos.cuentaMinutos, minutos],
    ['Segundos', textos.cuentaSegundos, segundos],
  ].map(([nombre, corto, valor]) => [nombre, corto, String(valor).padStart(2, '0')])

  return (
    <Seccion funciones={funciones} clase="oa-cuenta" id="oa-cuenta">
      <span className="oa-cuenta__cielo" aria-hidden="true" />
      <h2 className="oa-titulo">{llego ? textos.cuentaLlego : textos.cuentaFrase}</h2>
      {!llego && (
        <div className="oa-cuenta__fila" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
          {unidades.map(([nombre, corto, valor], i) => (
            <div key={nombre} className="oa-cuenta__unidad" data-aparece style={{ '--oa-turno': i }}>
              {i > 0 && <span className="oa-cuenta__dos" aria-hidden="true">:</span>}
              <span className="oa-cuenta__numero">
                {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                {nombre === 'Segundos' ? <b key={valor} className="oa-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
              </span>
              <span className="oa-cuenta__etiqueta" aria-hidden="true">{corto}</span>
              <span className="oa-solo-lector">{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="oa-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Seccion>
  )
}
