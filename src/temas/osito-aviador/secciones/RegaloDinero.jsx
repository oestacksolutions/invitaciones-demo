import { pesos } from '../../../comun/formato.js'
import { useRegaloDinero } from '../../../comun/useRegaloDinero.js'
import Dialogo from './Dialogo.jsx'
import { Recorte } from './Adorno.jsx'
import { IconoMoneda } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'

// "Mi alcancía" (Pro): la alcancía celeste, el texto y el regalo en dinero (chips de monto con borde frambuesa y monto libre).
// En la demo no se cobra nada.
export default function RegaloDinero({ evento, tema, funciones }) {
  const { campoOtro, botonPagar, montos, monto, otro, mensaje, setMensaje, error, dialogo, pagado, estaElegido, elegirMonto, escribirOtro, pagar, cerrar, aprobar } = useRegaloDinero(evento)
  const { textos, assets } = tema

  return (
    <div className="oa-alcancia">
      <span className="oa-alcancia-img" data-aparece aria-hidden="true">
        <Recorte recorte="alcancia" assets={assets} diferida />
        {/* la moneda (copia recortada de la misma imagen) baja un poco por la ranura al entrar; ver pro.css */}
        {assets.alcancia && (
          <span className="oa-alcancia-img__moneda">
            <img src={assets.alcancia} alt="" width="460" height="513" loading="lazy" decoding="async" />
          </span>
        )}
      </span>
      <IconoAnimado icono={IconoMoneda} funciones={funciones} />
      <h3 className="oa-alcancia__titulo">{textos.alcancia}</h3>
      <p className="oa-texto">{textos.regaloDinero}</p>
      <div className="oa-chips" role="group" aria-label="Montos sugeridos">
        {montos.map((m) => (
          <button key={m} type="button" className="oa-chip" aria-pressed={estaElegido(m)} onClick={() => elegirMonto(m)}>
            {pesos(m)}
          </button>
        ))}
      </div>
      <div className="oa-campo">
        <label className="oa-solo-lector" htmlFor="oa-otro-monto">
          Otro monto en pesos
        </label>
        <input id="oa-otro-monto" ref={campoOtro} className="oa-inp" type="text" inputMode="numeric" autoComplete="off" placeholder="Otro monto" value={otro} aria-invalid={Boolean(error)} aria-describedby={error ? 'oa-monto-error' : undefined} onChange={(e) => escribirOtro(e.target.value)} />
        {error && (
          <p id="oa-monto-error" className="oa-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <div className="oa-campo">
        <label className="oa-solo-lector" htmlFor="oa-mensaje-regalo">
          Un mensaje para Benja
        </label>
        <input id="oa-mensaje-regalo" className="oa-inp" type="text" autoComplete="off" maxLength={200} placeholder="Un mensaje para Benja" value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>
      <button ref={botonPagar} type="button" className="oa-boton" onClick={pagar}>
        Regalar con Mercado Pago
      </button>
      <p className="oa-nota" role="status">
        {pagado && '¡Gracias por tu regalo!'}
      </p>

      {dialogo === 'pago' && (
        <Dialogo titulo="Mercado Pago" onCerrar={cerrar}>
          <p className="oa-texto">Acá se abriría Mercado Pago para pagar {pesos(monto)}. En esta demo no se cobra nada.</p>
          <div className="oa-botones">
            <button type="button" className="oa-boton" onClick={aprobar}>
              Simular pago aprobado
            </button>
            <button type="button" className="oa-boton oa-boton--borde" onClick={cerrar}>
              Cancelar
            </button>
          </div>
        </Dialogo>
      )}
      {dialogo === 'gracias' && (
        <Dialogo titulo="¡Gracias!" onCerrar={cerrar}>
          <p className="oa-texto">Tu regalo de {pesos(monto)} llegó a la alcancía de Benja (simulado).</p>
          <div className="oa-botones">
            <button type="button" className="oa-boton oa-boton--borde" onClick={cerrar}>
              Cerrar
            </button>
          </div>
        </Dialogo>
      )}
    </div>
  )
}
