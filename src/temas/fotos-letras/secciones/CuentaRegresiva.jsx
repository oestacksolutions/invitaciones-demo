import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// "¡Falta poquito!": cuatro bloques separados por líneas verticales finas (como el bloque de la fecha de la tarjeta): el número grande
// en Lora rosa viejo y DÍAS / HORAS / MIN / SEG en mayúsculas chicas espaciadas. Cuenta hasta el inicio de la fiesta (evento.recepcion.hora).
// Con funciones.animaciones las líneas se dibujan al entrar y los segundos se desvanecen en cada cambio.
export default function CuentaRegresiva({ evento, tema, funciones }) {
  const { dias, horas, minutos, segundos, llego } = useCuentaRegresiva(instanteEvento(evento.fecha, evento.recepcion.hora, evento.huso))
  const { textos } = tema
  const unidades = [
    ['Días', textos.cuentaDias, dias],
    ['Horas', textos.cuentaHoras, horas],
    ['Minutos', textos.cuentaMinutos, minutos],
    ['Segundos', textos.cuentaSegundos, segundos],
  ].map(([nombre, corto, valor]) => [nombre, corto, String(valor).padStart(2, '0')])

  return (
    <Seccion funciones={funciones} clase="fl-cuenta" id="fl-cuenta">
      <h2 className="fl-titulo">{textos.cuentaTitulo}</h2>
      {llego ? (
        <p className="fl-texto">{textos.cuentaLlego}</p>
      ) : (
        <div className="fl-cuenta__fila" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
          {unidades.map(([nombre, corto, valor]) => (
            <div key={nombre} className="fl-cuenta__bloque" data-aparece>
              <span className="fl-cuenta__numero">{nombre === 'Segundos' ? <b key={valor} className="fl-cuenta__seg">{valor}</b> : <b>{valor}</b>}</span>
              <span className="fl-cuenta__etiqueta" aria-hidden="true">
                {corto}
              </span>
              <span className="fl-solo-lector">{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="fl-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.recepcion.hora}.
      </p>
    </Seccion>
  )
}
