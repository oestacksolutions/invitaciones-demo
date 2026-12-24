import { lugaresTexto } from '../../../comun/formato.js'
import CamposRsvpExtra from '../../../comun/CamposRsvpExtra.jsx'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'
import { Corazon } from './Iconos.jsx'

// Confirmación de Pro (en la demo se guarda en el navegador): una tarjeta papel con borde rosa suave. Los campos infantiles (adulto
// responsable, chicos y adultos con cupo repartido, edades, alergias y mensaje) los declara tema.js en formulario.campos: ver
// src/comun/README-formulario.md. Con ?i=CODIGO el nombre y el cupo llegan precargados.
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    return (
      <div className="ra-rsvp ra-rsvp--resumen">
        <p className="ra-solo-lector" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        {guardada.asiste ? (
          <>
            <span className="ra-sello-redondo ra-sello-redondo--ok" aria-hidden="true">
              <Corazon className="ra-rsvp__corazon" />
            </span>
            <p className="ra-rsvp__gracias">{textos.teEsperamos}</p>
            <p className="ra-texto">{lugaresTexto(guardada.cuantos)}</p>
          </>
        ) : (
          <p className="ra-texto">{textos.rsvpNoGracias}</p>
        )}
        <button type="button" className="ra-boton ra-boton--borde" onClick={cambiar}>
          {textos.cambiarRespuesta}
        </button>
      </div>
    )
  }

  return (
    <div className="ra-rsvp">
      <p className="ra-texto">{textos.formularioTexto}</p>
      {invitado && <p className="ra-nota">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="ra-nota">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, nombre, setNombre, asiste, setAsiste, extra, errores, idError, invalido, enviar } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'ra', onEnviar, campos: tema.formulario?.campos })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="ra-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="ra-form" onSubmit={enviar} noValidate>
      <div className="ra-campo">
        <label htmlFor="ra-rsvp-nombre">{textos.nombreInvitado}</label>
        <input id="ra-rsvp-nombre" data-campo="nombre" className="ra-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="ra-opciones" aria-describedby={errores.asiste ? idError('asiste') : undefined}>
        <legend>{textos.rsvpLegend}</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto} className="ra-opcion">
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            <span>{texto}</span>
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      <CamposRsvpExtra extra={extra} errores={errores} idError={idError} invalido={invalido} prefijo="ra" />

      <button type="submit" className="ra-boton">
        {textos.confirmarEnviar}
        <Corazon className="ra-boton__corazon" />
      </button>
    </form>
  )
}
