import { fechaLarga } from '../../../logica/fechas.js'
import { instanteEvento, useCuentaRegresiva } from '../../../logica/useCuentaRegresiva.js'
import Seccion from './Seccion.jsx'

// "¡Falta poquito!": cuatro globitos redondos beige con borde fino (con su nudo y un hilito), cada uno con el número grande en Cormorant y
// DÍAS / HS / MIN / SEG en mayúsculas de 12 px o más. Cuenta hasta el inicio de la fiesta (evento.recepcion.hora). Con funciones.animaciones
// los globitos aparecen de a uno y los segundos se desvanecen en cada cambio.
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
    <Seccion funciones={funciones} clase="os-cuenta" id="os-cuenta">
      <h2 className="os-titulo-seccion" data-aparece>
        {textos.cuentaTitulo}
      </h2>
      {llego ? (
        <p className="os-texto">{textos.cuentaLlego}</p>
      ) : (
        <div className="os-cuenta__fila" role="timer" aria-live="off" aria-label={`Tiempo que falta para el cumple de ${evento.nombres[0]}`}>
          {unidades.map(([nombre, corto, valor]) => (
            <div key={nombre} className="os-cuenta__bloque" data-aparece>
              <span className="os-cuenta__globo">
                <span className="os-cuenta__numero">{nombre === 'Segundos' ? <b key={valor} className="os-cuenta__seg">{valor}</b> : <b>{valor}</b>}</span>
                <span className="os-cuenta__etiqueta" aria-hidden="true">
                  {corto}
                </span>
              </span>
              <span className="os-cuenta__hilo" aria-hidden="true" />
              <span className="os-solo-lector">{nombre}</span>
            </div>
          ))}
        </div>
      )}
      <p className="os-solo-lector">
        La fiesta es el {fechaLarga(evento.fecha)} a las {evento.recepcion.hora}.
      </p>
    </Seccion>
  )
}
