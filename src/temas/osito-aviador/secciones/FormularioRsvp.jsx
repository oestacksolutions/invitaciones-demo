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
      <div className="oa-rsvp oa-rsvp--resumen">
        <p className="oa-solo-lector" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        {guardada.asiste ? (
          <>
            <span className="oa-nube oa-nube--ok" aria-hidden="true">
              <IconoCheck className="oa-icono--confirmado" />
            </span>
            <p className="oa-rsvp__gracias">{textos.teEsperamos}</p>
            <p className="oa-texto">{lugaresTexto(guardada.cuantos)}</p>
          </>
        ) : (
          <p className="oa-texto">{textos.rsvpNoGracias}</p>
        )}
        <button type="button" className="oa-boton oa-boton--borde" onClick={cambiar}>
          {textos.cambiarRespuesta}
        </button>
      </div>
    )
  }

  return (
    <div className="oa-rsvp">
      <p className="oa-texto">{textos.formularioTexto}</p>
      {invitado && <p className="oa-nota">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="oa-nota">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, nombre, setNombre, asiste, setAsiste, extra, errores, idError, invalido, enviar } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'oa', onEnviar, campos: tema.formulario?.campos })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="oa-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="oa-form" onSubmit={enviar} noValidate>
      <div className="oa-campo">
        <label htmlFor="oa-rsvp-nombre">{textos.nombreInvitado}</label>
        <input id="oa-rsvp-nombre" data-campo="nombre" className="oa-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="oa-opciones" aria-describedby={errores.asiste ? idError('asiste') : undefined}>
        <legend>{textos.rsvpLegend}</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto} className="oa-opcion">
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            <span>{texto}</span>
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      <CamposRsvpExtra extra={extra} errores={errores} idError={idError} invalido={invalido} prefijo="oa" />

      <button type="submit" className="oa-boton">
        {textos.confirmarEnviar}
      </button>
    </form>
  )
}
