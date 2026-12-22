import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'

// Confirmación del plan Pro (en la demo se guarda en el navegador)
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    const pedido = guardada.menu && guardada.menu !== 'Ninguno' ? guardada.menu : ''
    return (
      <div className="sp-rsvp sp-rsvp--resumen">
        <p className="sp-aviso" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        <p className="sp-aviso">Tu respuesta</p>
        <p className="sp-rsvp__respuesta">{guardada.asiste ? textos.rsvpSi : textos.rsvpNo}</p>
        {guardada.asiste && <p className="sp-aviso">{lugaresTexto(guardada.cuantos)}</p>}
        {guardada.asiste && pedido && <p className="sp-aviso">Restricciones: {pedido}</p>}
        <button type="button" className="sp-boton" onClick={cambiar}>
          Cambiar mi respuesta
        </button>
      </div>
    )
  }

  return (
    <div className="sp-rsvp">
      <p className="sp-aviso">{textos.formularioTexto}</p>
      {invitado && <p className="sp-aviso sp-rsvp__reserva">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="sp-aviso">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, menusFijos, nombre, setNombre, asiste, setAsiste, cuantos, setCuantos, menu, setMenu, menuOtro, setMenuOtro, cancion, setCancion, mensaje, setMensaje, errores, idError, invalido, enviar } =
    useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'sp', onEnviar })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="sp-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="sp-form" onSubmit={enviar} noValidate>
      <div className="sp-campo">
        <label htmlFor="sp-rsvp-nombre">Nombre</label>
        <input id="sp-rsvp-nombre" data-campo="nombre" className="sp-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="sp-rsvp__opciones" aria-describedby={errores.asiste ? 'sp-err-asiste' : undefined}>
        <legend>¿Vas a venir?</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto}>
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            {texto}
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      {asiste !== false && (
        <>
          <div className="sp-campo">
            <label htmlFor="sp-rsvp-cuantos">Cantidad de personas</label>
            <span className="sp-desplegable">
              <select id="sp-rsvp-cuantos" className="sp-inp" value={cuantos} onChange={(e) => setCuantos(Number(e.target.value))}>
                {Array.from({ length: maximo }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n === 1 ? '1 persona' : `${n} personas`}
                  </option>
                ))}
              </select>
            </span>
          </div>
          <div className="sp-campo">
            <label htmlFor="sp-rsvp-menu">Restricciones alimentarias</label>
            <span className="sp-desplegable">
              <select id="sp-rsvp-menu" className="sp-inp" value={menu} onChange={(e) => setMenu(e.target.value)}>
                {menusFijos.map((m) => (
                  <option key={m}>{m}</option>
                ))}
              </select>
            </span>
          </div>
          {menu === 'Otro' && (
            <div className="sp-campo">
              <label htmlFor="sp-rsvp-otro">¿Cuál?</label>
              <input id="sp-rsvp-otro" data-campo="menuOtro" className="sp-inp" type="text" autoComplete="off" maxLength={80} value={menuOtro} onChange={(e) => setMenuOtro(e.target.value)} {...invalido('menuOtro')} />
              {error('menuOtro')}
            </div>
          )}
        </>
      )}

      <div className="sp-campo">
        <label htmlFor="sp-rsvp-cancion">Una canción para bailar</label>
        <input id="sp-rsvp-cancion" className="sp-inp" type="text" autoComplete="off" maxLength={100} value={cancion} onChange={(e) => setCancion(e.target.value)} />
      </div>
      <div className="sp-campo">
        <label htmlFor="sp-rsvp-mensaje">Mensaje para los novios</label>
        <textarea id="sp-rsvp-mensaje" className="sp-inp" rows={3} maxLength={300} value={mensaje} onChange={(e) => setMensaje(e.target.value)} />
      </div>

      <button type="submit" className="sp-boton sp-boton--lleno">
        Enviar
      </button>
    </form>
  )
}
