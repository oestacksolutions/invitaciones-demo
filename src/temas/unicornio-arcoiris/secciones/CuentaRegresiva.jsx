import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// "¡Falta poquito!": cuatro tarjetitas de papel, cada una con su pastel (rosa, celeste, lila y amarillo): arriba el número grande en
// Fredoka y abajo, sobre la crema, DÍAS · HORAS · MINUTOS · SEGUNDOS en Prata chica. Cuenta hasta el inicio de la fiesta (evento.ceremonia.hora).
const PASTELES = ['rosa', 'celeste', 'lila', 'amarillo']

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
    <Seccion funciones={funciones} clase="ua-cuenta" id="ua-cuenta">
      <h2 className="ua-titulo">{llego ? textos.cuentaLlego : textos.cuentaFrase}</h2>
      {!llego && (
        <>
          <p className="ua-frase">{textos.cuentaTitulo}</p>
          <div className="ua-cuenta__tarjetas" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
            {unidades.map(([nombre, valor], i) => (
              <div key={nombre} className={`ua-tarjeta ua-tarjeta--${PASTELES[i]}`} data-aparece style={{ '--ua-turno': i }}>
                <span className="ua-tarjeta__numero">
                  {/* los segundos se vuelven a montar en cada cambio: entran desvanecidos */}
                  {nombre === 'Segundos' ? <b key={valor} className="ua-cuenta__segundos">{valor}</b> : <b>{valor}</b>}
                </span>
                <span className="ua-tarjeta__etiqueta">{nombre}</span>
              </div>
            ))}
          </div>
        </>
      )}
      <p className="ua-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.ceremonia.hora}.
      </p>
    </Seccion>
  )
}
