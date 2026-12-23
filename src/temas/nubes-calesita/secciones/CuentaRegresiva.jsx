import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// "¡Falta poquito!": cuatro nubes de CSS (círculo crema con borde de puntitos de perla) con los números grandes y, debajo,
// DÍAS · HORAS · MINUTOS · SEGUNDOS en versalitas. Cuenta hasta el inicio de la fiesta (evento.ceremonia.hora).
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
    <Seccion funciones={funciones} clase="nc-cuenta" id="nc-cuenta">
      <h2 className="nc-titulo">{llego ? textos.cuentaLlego : textos.cuentaFrase}</h2>
      {!llego && (
        <>
          <p className="nc-texto nc-cuenta__sub">{textos.cuentaTitulo}</p>
          <div className="nc-cuenta__numeros" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
            {unidades.map(([nombre, valor], i) => (
              <div key={nombre} className="nc-nube" data-aparece style={{ '--nc-turno': i }}>
                <span className="nc-nube__disco">
                  {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                  {nombre === 'Segundos' ? <b key={valor} className="nc-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
                </span>
                <span className="nc-nube__etiqueta">{nombre}</span>
              </div>
            ))}
          </div>
        </>
      )}
      <p className="nc-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Seccion>
  )
}
