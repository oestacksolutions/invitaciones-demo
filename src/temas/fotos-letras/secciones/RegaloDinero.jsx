import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'
import { IconoAlcancia } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'

// "Mi alcancía" (Pro): un ícono de alcancía de línea fina rosa, el texto y el regalo en dinero (chips de monto con borde rosa y monto libre),
// debajo de alias, CBU y talles. En la demo no se cobra nada.
export default function RegaloDinero({ evento, tema, funciones }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } = useRegaloDinero(evento)
  const { textos } = tema
  const nombre = evento.nombres[0]

  return (
    <div className="fl-alcancia">
      <IconoAnimado icono={IconoAlcancia} funciones={funciones} />
      <h3 className="fl-subtitulo">{textos.alcancia}</h3>
      <p className="fl-texto">{textos.regaloDinero}</p>
      <div className="fl-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="fl-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="fl-campo">
        <label className="fl-solo-lector" htmlFor="fl-otro-monto">
          Otro monto en pesos
        </label>
        <input id="fl-otro-monto" ref={campoOtro} className="fl-inp" type="text" inputMode="numeric" autoComplete="off" placeholder="Otro monto" value={otro} aria-invalid={Boolean(error)} aria-describedby={error ? 'fl-monto-error' : undefined} onChange={(e) => escribirOtro(e.target.value)} />
        {error && (
          <p id="fl-monto-error" className="fl-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="fl-campo">
        <label className="fl-solo-lector" htmlFor="fl-mensaje-regalo">
          Un mensaje para {nombre}
        </label>
        <input id="fl-mensaje-regalo" className="fl-inp" type="text" autoComplete="off" maxLength={200} placeholder={`Un mensaje para ${nombre}`} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="fl-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="fl-nota" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="fl-texto">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="fl-botones">
            <button type="button" className="fl-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="fl-boton fl-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="fl-texto">Tu regalo de {pesos(monto)} llegó a la alcancía de {nombre} (simulado).</p>
          <div className="fl-botones">
            <button type="button" className="fl-boton fl-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
