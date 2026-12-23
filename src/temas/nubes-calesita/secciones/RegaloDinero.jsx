import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'
import { Recorte } from './Adorno.jsx'
import { IconoMoneda } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'

// "Mi alcancía" (Pro): el chanchito bordado, el texto y el regalo en dinero (chips de monto con borde rosa oscuro y monto libre).
// En la demo no se cobra nada.
export default function RegaloDinero({ evento, tema, funciones }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } = useRegaloDinero(evento)
  const { textos, assets } = tema

  return (
    <div className="nc-alcancia">
      <span className="nc-chanchito" data-aparece aria-hidden="true">
        <Recorte recorte="chanchito" assets={assets} diferida />
      </span>
      <IconoAnimado icono={IconoMoneda} funciones={funciones} />
      <h3 className="nc-alcancia__titulo">{textos.alcancia}</h3>
      <p className="nc-texto">{textos.regaloDinero}</p>
      <div className="nc-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="nc-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="nc-campo">
        <label className="nc-solo-lector" htmlFor="nc-otro-monto">
          Otro monto en pesos
        </label>
        <input id="nc-otro-monto" ref={campoOtro} className="nc-inp" type="text" inputMode="numeric" autoComplete="off" placeholder="Otro monto" value={otro} aria-invalid={Boolean(error)} aria-describedby={error ? 'nc-monto-error' : undefined} onChange={(e) => escribirOtro(e.target.value)} />
        {error && (
          <p id="nc-monto-error" className="nc-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="nc-campo">
        <label className="nc-solo-lector" htmlFor="nc-mensaje-regalo">
          Un mensaje para Emma
        </label>
        <input id="nc-mensaje-regalo" className="nc-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para Emma" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="nc-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="nc-nota" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="nc-texto">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="nc-botones">
            <button type="button" className="nc-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="nc-boton nc-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="nc-texto">Tu regalo de {pesos(monto)} llegó a la alcancía de Emma (simulado).</p>
          <div className="nc-botones">
            <button type="button" className="nc-boton nc-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
