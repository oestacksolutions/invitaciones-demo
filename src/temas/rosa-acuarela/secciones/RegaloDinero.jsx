import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'
import { IconoAlcancia } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'

// "Mi alcancía" (Pro): una tarjeta papel con borde rosa, un ícono de alcancía de línea fina, el texto y el regalo en dinero (chips de monto con
// borde rosa viejo y monto libre). En la demo no se cobra nada.
export default function RegaloDinero({ evento, tema, funciones }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } = useRegaloDinero(evento)
  const { textos } = tema
  const nombre = evento.nombres[0]

  return (
    <div className="ra-alcancia">
      <IconoAnimado icono={IconoAlcancia} funciones={funciones} />
      <h3 className="ra-titulo ra-titulo--chico">{textos.alcancia}</h3>
      <p className="ra-texto">{textos.regaloDinero}</p>
      <div className="ra-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="ra-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="ra-campo">
        <label className="ra-solo-lector" htmlFor="ra-otro-monto">
          Otro monto en pesos
        </label>
        <input id="ra-otro-monto" ref={campoOtro} className="ra-inp" type="text" inputMode="numeric" autoComplete="off" placeholder="Otro monto" value={otro} aria-invalid={Boolean(error)} aria-describedby={error ? 'ra-monto-error' : undefined} onChange={(e) => escribirOtro(e.target.value)} />
        {error && (
          <p id="ra-monto-error" className="ra-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="ra-campo">
        <label className="ra-solo-lector" htmlFor="ra-mensaje-regalo">
          Un mensaje para {nombre}
        </label>
        <input id="ra-mensaje-regalo" className="ra-inp" type="text" autoComplete="off" maxLength={200} placeholder={`Un mensaje para ${nombre}`} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="ra-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="ra-nota" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="ra-texto">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="ra-botones">
            <button type="button" className="ra-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="ra-boton ra-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="ra-texto">Tu regalo de {pesos(monto)} llegó a la alcancía de {nombre} (simulado).</p>
          <div className="ra-botones">
            <button type="button" className="ra-boton ra-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
