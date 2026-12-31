import CamposRsvpExtra from '../../../comun/CamposRsvpExtra.jsx'
import { lugaresTexto } from '../../../comun/formato.js'
import { useCamposRsvp, useFormularioRsvp } from '../../../comun/useFormularioRsvp.js'
import { FranjaChica } from '../Tarjeta.jsx'

// Confirmación de Pro (en la demo se guarda en el navegador). Los campos infantiles (adulto responsable, chicos y adultos con cupo repartido,
// edades, alergias y mensaje) los declara tema.js en formulario.campos: ver src/comun/README-formulario.md. Con ?i=CODIGO el nombre y el cupo
// llegan precargados. Campos blancos con borde rosa y etiquetas en mayúsculas chicas; "CONFIRMAR" relleno. Ya confirmado: una mini franja de
// foto con "¡sí!", "¡Te esperamos!" y "Cambiar mi respuesta".
export default function FormularioRsvp({ evento, tema }) {
  const { invitado, guardada, enviado, clave, mostrarResumen, maximo, limite, cambiar, guardar } = useFormularioRsvp(evento)
  const { textos } = tema

  if (mostrarResumen) {
    return (
      <div className="fl-rsvp fl-rsvp--resumen">
        <p className="fl-solo-lector" role="status">
          {enviado && textos.rsvpGracias}
        </p>
        {guardada.asiste ? (
          <>
            <FranjaChica evento={evento} tema={tema} i={0} letra={textos.rsvpLetra} />
            <p className="fl-rsvp__gracias">{textos.teEsperamos}</p>
            <p className="fl-texto">{lugaresTexto(guardada.cuantos)}</p>
          </>
        ) : (
          <p className="fl-texto">{textos.rsvpNoGracias}</p>
        )}
        <button type="button" className="fl-boton fl-boton--borde" onClick={cambiar}>
          {textos.cambiarRespuesta}
        </button>
      </div>
    )
  }

  return (
    <div className="fl-rsvp">
      <p className="fl-texto">{textos.formularioTexto}</p>
      {invitado && <p className="fl-nota">{(invitado.lugares > 1 ? textos.reservaGrupal : textos.reserva).replace('{lugares}', lugaresTexto(invitado.lugares))}</p>}
      <p className="fl-nota">{limite}</p>
      <Formulario key={clave} evento={evento} tema={tema} invitado={invitado} inicial={guardada} maximo={maximo} onEnviar={guardar} />
    </div>
  )
}

function Formulario({ evento, tema, invitado, inicial, maximo, onEnviar }) {
  const { formulario, nombre, setNombre, asiste, setAsiste, extra, errores, idError, invalido, enviar } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'fl', onEnviar, campos: tema.formulario?.campos })
  const { textos } = tema

  const error = (campo) =>
    errores[campo] && (
      <p id={idError(campo)} className="fl-error" role="alert">
        {errores[campo]}
      </p>
    )

  return (
    <form ref={formulario} className="fl-form" onSubmit={enviar} noValidate>
      <div className="fl-campo">
        <label htmlFor="fl-rsvp-nombre">{textos.nombreInvitado}</label>
        <input id="fl-rsvp-nombre" data-campo="nombre" className="fl-inp" type="text" autoComplete="off" value={nombre} readOnly={Boolean(invitado)} onChange={(e) => setNombre(e.target.value)} {...invalido('nombre')} />
        {error('nombre')}
      </div>

      <fieldset className="fl-opciones" aria-describedby={errores.asiste ? idError('asiste') : undefined}>
        <legend>{textos.rsvpLegend}</legend>
        {[
          [true, textos.rsvpSi],
          [false, textos.rsvpNo],
        ].map(([valor, texto], i) => (
          <label key={texto} className="fl-opcion">
            <input type="radio" name="asiste" data-campo={i === 0 ? 'asiste' : undefined} checked={asiste === valor} onChange={() => setAsiste(valor)} />
            <span>{texto}</span>
          </label>
        ))}
        {error('asiste')}
      </fieldset>

      <CamposRsvpExtra extra={extra} errores={errores} idError={idError} invalido={invalido} prefijo="fl" />

      <button type="submit" className="fl-boton">
        {textos.confirmarEnviar}
      </button>
    </form>
  )
}
