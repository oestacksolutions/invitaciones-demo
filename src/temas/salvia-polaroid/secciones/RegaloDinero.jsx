import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'

// Regalo en dinero (Pro): en la demo no se cobra nada
export default function RegaloDinero({ evento, texto }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } =
    useRegaloDinero(evento)

  return (
    <div className="sp-dinero">
      <p className="sp-aviso">{texto}</p>
      <div className="sp-dinero__montos" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="sp-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="sp-campo">
        <label className="sp-solo-lector" htmlFor="sp-otro-monto">
          Otro monto en pesos
        </label>
        <input
          id="sp-otro-monto"
          ref={campoOtro}
          className="sp-inp"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder="Otro monto"
          value={otro}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'sp-monto-error' : undefined}
          onChange={(e) => escribirOtro(e.target.value)}
        />
        {error && (
          <p id="sp-monto-error" className="sp-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="sp-campo">
        <label className="sp-solo-lector" htmlFor="sp-mensaje-regalo">
          Un mensaje para los novios
        </label>
        <input id="sp-mensaje-regalo" className="sp-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para los novios" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="sp-boton sp-boton--lleno" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="sp-aviso" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="sp-aviso">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="sp-botones">
            <button type="button" className="sp-boton sp-boton--lleno" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="sp-boton" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="sp-aviso">Tu regalo de {pesos(monto)} llegó a los novios (simulado).</p>
          <div className="sp-botones">
            <button type="button" className="sp-boton" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
