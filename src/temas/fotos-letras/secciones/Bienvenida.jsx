import { Fragment } from 'react'
import { useInvitado } from '../../../logica/useInvitado.js'
import Tarjeta, { FranjaChica } from '../Tarjeta.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la tarjeta derecha, sin rotar, sobre fondo blanco y con su mismo margen) y, debajo, el texto de bienvenida (evento.bienvenida,
// editable; sin él, tema.textos) firmado por los anfitriones, con una franja de foto con su letra como adorno.
// Pro (funciones.invitadoPersonal): con ?i=CODIGO, "Invitación para {nombre}" bajo la tarjeta y "¡Hola, {nombre}!" en lugar del título; y los
// "Pases": el número de lugares grande, la línea vertical y "lugares reservados para vos" (sin código, el valor por defecto).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos } = tema
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal)
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto
  const bienvenida = evento.bienvenida ?? {}
  const titulo = personal && invitado ? textos.hola.replace('{nombre}', invitado.nombre) : bienvenida.titulo ?? (Number(evento.edad) === 1 ? textos.primerAnito : textos.cumploEdad.replace('{n}', evento.edad))
  return (
    <Fragment>
      <section className="fl-tapa" id="fl-inicio">
        <Tarjeta evento={evento} tema={tema} como="h1" clase="fl-tarjeta--tapa" />
        {personal && invitado && <p className="fl-tapa__para">{textos.invitacionPara.replace('{nombre}', invitado.nombre)}</p>}
      </section>
      <Seccion funciones={funciones} clase="fl-bienvenida" id="fl-bienvenida">
        <FranjaChica evento={evento} tema={tema} i={0} />
        <h2 className="fl-titulo">{titulo}</h2>
        <p className="fl-texto">{bienvenida.texto ?? textos.bienvenidaTexto}</p>
        {personal && (
          <div className="fl-fila fl-pases" data-aparece>
            <span className="fl-solo-lector">{textos.pasesReservados}</span>
            <p className="fl-fila__dato fl-pases__numero">{cupo}</p>
            <p className="fl-fila__detalle fl-pases__detalle">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</p>
          </div>
        )}
        {evento.anfitriones?.length > 0 && <p className="fl-firma">{textos.deParteDe.replace('{anfitriones}', evento.anfitriones.join(' y '))}</p>}
      </Seccion>
    </Fragment>
  )
}
