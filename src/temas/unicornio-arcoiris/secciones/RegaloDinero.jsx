import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'
import { Recorte } from './Adorno.jsx'
import { IconoMoneda } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'

// "Mi alcancía" (Pro): el chanchito de papel, el texto y el regalo en dinero (chips de monto con borde frambuesa y monto libre).
// En la demo no se cobra nada.
export default function RegaloDinero({ evento, tema, funciones }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } = useRegaloDinero(evento)
  const { textos, assets } = tema

  return (
    <div className="ua-alcancia">
      <span className="ua-chanchito" data-aparece aria-hidden="true">
        <Recorte recorte="chanchito" assets={assets} diferida />
        {/* la moneda (copia recortada de la misma imagen) baja un poco por la ranura al entrar; ver pro.css */}
        {assets.chanchito && (
          <span className="ua-chanchito__moneda">
            <img src={assets.chanchito} alt="" width="520" height="498" loading="lazy" decoding="async" />
          </span>
        )}
      </span>
      <IconoAnimado icono={IconoMoneda} funciones={funciones} />
      <h3 className="ua-alcancia__titulo">{textos.alcancia}</h3>
      <p className="ua-texto">{textos.regaloDinero}</p>
      <div className="ua-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="ua-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="ua-campo">
        <label className="ua-solo-lector" htmlFor="ua-otro-monto">
          Otro monto en pesos
        </label>
        <input id="ua-otro-monto" ref={campoOtro} className="ua-inp" type="text" inputMode="numeric" autoComplete="off" placeholder="Otro monto" value={otro} aria-invalid={Boolean(error)} aria-describedby={error ? 'ua-monto-error' : undefined} onChange={(e) => escribirOtro(e.target.value)} />
        {error && (
          <p id="ua-monto-error" className="ua-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="ua-campo">
        <label className="ua-solo-lector" htmlFor="ua-mensaje-regalo">
          Un mensaje para Martina
        </label>
        <input id="ua-mensaje-regalo" className="ua-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para Martina" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="ua-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="ua-nota" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="ua-texto">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="ua-botones">
            <button type="button" className="ua-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="ua-boton ua-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="ua-texto">Tu regalo de {pesos(monto)} llegó a la alcancía de Martina (simulado).</p>
          <div className="ua-botones">
            <button type="button" className="ua-boton ua-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
