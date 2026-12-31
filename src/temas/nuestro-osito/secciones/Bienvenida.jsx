import { Fragment } from 'react'
import { useInvitado } from '../../../logica/useInvitado.js'
import Tarjeta, { GlobitoChico } from '../Tarjeta.jsx'
import Seccion from './Seccion.jsx'

// Tapa (la tarjeta derecha, sin rotar, sobre blanco y con su mismo margen) y, debajo, el texto de bienvenida (evento.bienvenida, editable;
// sin él, tema.textos) firmado por los anfitriones, con un globito con foto como adorno.
// Pro (funciones.invitadoPersonal): con ?i=CODIGO, "Invitación para {nombre}" bajo la tarjeta y "¡Hola, {nombre}!" en lugar del título; y los
// "Pases": el número de lugares grande, la línea vertical y "lugares para vos" (sin código, el valor por defecto).
export default function Bienvenida({ evento, tema, funciones }) {
  const { textos } = tema
  const bienvenida = evento.bienvenida ?? {}
  const nombre = evento.nombres[0]
  const invitado = useInvitado(evento)
  const personal = Boolean(funciones?.invitadoPersonal)
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto
  const titulo = personal && invitado ? textos.hola.replace('{nombre}', invitado.nombre) : bienvenida.titulo ?? (Number(evento.edad) === 1 ? textos.primerAnito : textos.cumploEdad.replace('{n}', evento.edad)).replace('{nombre}', nombre)
  return (
    <Fragment>
      <section className="os-tapa" id="os-inicio">
        <Tarjeta evento={evento} tema={tema} como="h1" clase="os-tarjeta--tapa" />
        {personal && invitado && <p className="os-tapa__para">{textos.invitacionPara.replace('{nombre}', invitado.nombre)}</p>}
      </section>
      <Seccion funciones={funciones} clase="os-bienvenida" id="os-bienvenida">
        <GlobitoChico tema={tema} foto="foto1" />
        <h2 className="os-titulo-seccion" data-aparece>{titulo}</h2>
        <p className="os-texto" data-aparece>{bienvenida.texto ?? textos.bienvenidaTexto}</p>
        {personal && (
          <div className="os-fila os-pases" data-aparece>
            <span className="os-solo-lector">{textos.pasesReservados}</span>
            <p className="os-fila__dato os-pases__numero">{cupo}</p>
            <p className="os-fila__detalle os-pases__detalle">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</p>
          </div>
        )}
        {evento.anfitriones?.length > 0 && <p className="os-firma">{textos.deParteDe.replace('{anfitriones}', evento.anfitriones.join(' y '))}</p>}
      </Seccion>
    </Fragment>
  )
}
