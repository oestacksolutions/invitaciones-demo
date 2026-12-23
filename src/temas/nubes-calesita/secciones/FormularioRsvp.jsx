import { lugaresTexto } from '../../../comun/formato.js'
import CamposRsvpExtra from '../../../comun/CamposRsvpExtra.jsx'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'
import { IconoCheck } from './Iconos.jsx'

// Confirmación de Pro (en la demo se guarda en el navegador). Los campos infantiles (adulto responsable, chicos y adultos con
// cupo repartido, edades, alergias y mensaje) los declara tema.js en formulario.campos: ver src/comun/README-formulario.md.
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    return (
      <div className="nc-rsvp nc-rsvp--resumen">
        <p className="nc-solo-lector" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        {guardada.asiste ? (
          <>
            <div className="nc-nube nc-nube--confirmado">
              <span className="nc-nube__disco">
                <IconoCheck className="nc-icono--confirmado" />
              </span>
            </div>
            <p className="nc-rsvp__gracias">{textos.teEsperamos}</p>
            <p className="nc-texto">{lugaresTexto(guardada.cuantos)}</p>
          </>
        ) : (
          <p className="nc-texto">{textos.rsvpNoGracias}</p>
        )}
        <button type="button" className="nc-boton nc-boton--borde" onClick={cambiar}>
          {textos.cambiarRespuesta}
        </button>
      </div>
    )
  }

  return (
    <div className="nc-rsvp">
      <p className="nc-texto">{textos.formularioTexto}</p>
      {invitado && <p className="nc-nota">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="nc-nota">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, nombre, setNombre, asiste, setAsiste, extra, errores, idError, invalido, enviar } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'nc', onEnviar, campos: tema.formulario?.campos })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="nc-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="nc-form" onSubmit={enviar} noValidate>
      <div className="nc-campo">
        <label htmlFor="nc-rsvp-nombre">{textos.nombreInvitado}</label>
        <input id="nc-rsvp-nombre" data-campo="nombre" className="nc-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="nc-opciones" aria-describedby={errores.asiste ? idError('asiste') : undefined}>
        <legend>{textos.rsvpLegend}</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto} className="nc-opcion">
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            <span>{texto}</span>
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      <CamposRsvpExtra extra={extra} errores={errores} idError={idError} invalido={invalido} prefijo="nc" />

      <button type="submit" className="nc-boton">
        {textos.confirmarEnviar}
      </button>
    </form>
  )
}
