import { useId } from 'react'
import { fechaDiaMes } from '../../logica/fechas.js'
import { DATOS, GLOBO, OSITO, PALABRA, TARJETA, TITULO, disponerPalabra, hiloDelGlobo, pataDelOsito } from './composicion.js'
import { armarPalabraConGlobo, fotosParaLetras } from './edad.js'
import { horaCorta } from './secciones/hora.js'
import { Recorte } from './secciones/Recorte.jsx'

// La tarjeta: el corazón del tema, idéntica a la referencia (docs/referencia/nuestro-osito-referencia.jpg) y ESPEJADA (composicion.js).
// Blanca (papel-blanco), proporción TARJETA.proporcion. De arriba abajo: "Nuestro osito cumple" en cursiva; la edad en palabras escrita con
// fotos (cada letra es una ventana con una foto; la "o" es el globo, con foto-1 y un borde fino beige); el hilo del globo hasta la patita
// del osito de acuarela (abajo a la derecha); y, a la izquierda del osito, los datos: "TE ESPERAMOS PARA FESTEJAR", "El primer cumple de
// Benja", la fecha, el lugar, la dirección y "Confirmale a Sara" (con el número si existe VITE_WHATSAPP).
// La palabra, el globo y el hilo son UN SVG con viewBox 0 0 100 140 (las unidades de composicion.js, % del ancho de la tarjeta). Todo lo
// demás se mide en cqw de la propia tarjeta (container-type en base.css): se ve igual a cualquier ancho. Lleva solo <span> para poder ir
// dentro de un botón (la portada); `como` cambia la etiqueta del título (en la tapa es el h1).

// "5491100000000" -> "+54 9 11 0000-0000" (celular argentino); cualquier otro: "+" y los dígitos
const telefonoLindo = (numero) => {
  const d = String(numero ?? '').replace(/\D/g, '')
  if (!d) return ''
  return /^549\d{10}$/.test(d) ? `+54 9 ${d.slice(3, 5)} ${d.slice(5, 9)}-${d.slice(9)}` : `+${d}`
}

const diaSemana = (fecha) => {
  const [a, m, d] = fecha.split('-').map(Number)
  return new Date(Date.UTC(a, m - 1, d)).toLocaleDateString('es-AR', { weekday: 'long', timeZone: 'UTC' })
}

// modo = 'portada': la portada Premium (PortadaPremium.jsx) dibuja aparte el globo, el hilo y el osito, que se mueven hasta su lugar, y la
// tarjeta suma, por cada letra, un contorno y una ventana que se llena de abajo hacia arriba (clases os-contorno y os-llena).
export default function Tarjeta({ evento, tema, como: Titulo = 'span', clase = '', modo = 'tapa' }) {
  const enPortada = modo === 'portada'
  const { textos, assets } = tema
  const id = useId().replace(/:/g, '')
  const nombre = evento.nombres[0]
  const { palabra, piezas } = armarPalabraConGlobo(evento.edad)
  const conFotos = fotosParaLetras(piezas, evento.galeria)
  const { filas, globo } = disponerPalabra(conFotos)
  const pata = pataDelOsito()
  const indices = new Map(filas.flatMap((f) => f.piezas).filter((p) => !p.globo).map((p, n) => [p, n])) // la posición de cada letra (para escalonar su llenado)
  const anfitrion = evento.anfitriones?.[0]
  const telefono = telefonoLindo(import.meta.env.VITE_WHATSAPP)
  const { recepcion } = evento
  const titulo = textos.tituloTarjeta
  const tamTitulo = Math.min(TITULO.tam, TITULO.anchoMax / (titulo.length * TITULO.emPorLetra))
  const frase = (Number(evento.edad) === 1 ? textos.primerCumple : textos.cumpleDe).replace('{nombre}', nombre)

  return (
    <span className={`os-tarjeta ${enPortada ? 'os-tarjeta--portada ' : ''}${clase}`} style={{ aspectRatio: `1 / ${TARJETA.proporcion}` }}>
      <Titulo className="os-titulo" style={{ top: `${TITULO.y}cqw`, fontSize: `${tamTitulo.toFixed(2)}cqw` }}>
        {titulo}
      </Titulo>
      <span className="os-solo-lector">{`${nombre} ${textos.cumpleLector} ${palabra}`}</span>

      {/* la palabra con fotos, el globo y su hilo hasta el osito (el osito va encima: la patita tapa la punta del hilo) */}
      <svg className="os-palabra" viewBox={`0 0 ${TARJETA.ancho} ${TARJETA.alto}`} aria-hidden="true" focusable="false">
        <defs>
          {filas.flatMap((fila) =>
            fila.piezas.map((p, i) =>
              p.globo ? (
                <clipPath key={`c${fila.centroY}${i}`} id={`${id}-g`}>
                  <ellipse cx={p.cx} cy={p.cy} rx={p.w / 2} ry={p.h / 2} />
                </clipPath>
              ) : (
                <clipPath key={`c${fila.centroY}${i}`} id={`${id}-l${fila.centroY}-${i}`}>
                  <text x={p.x} y={p.y + p.h} className="os-letra" fontSize={p.h / PALABRA.capHeight} textLength={p.w} lengthAdjust="spacingAndGlyphs">
                    {p.letra.toUpperCase()}
                  </text>
                </clipPath>
              ),
            ),
          )}
        </defs>
        {globo && !enPortada && <path className="os-hilo" d={hiloDelGlobo(globo.nudo, pata)} />}
        {filas.map((fila) =>
          fila.piezas.map((p, i) => {
            if (p.globo) {
              return enPortada ? null : (
                <g key={`p${fila.centroY}${i}`}>
                  <g clipPath={`url(#${id}-g)`}>
                    <rect className="os-ventana" x={p.x} y={p.y} width={p.w} height={p.h} />
                    {assets[p.foto] && <image href={assets[p.foto]} x={p.x} y={p.y} width={p.w} height={p.h} preserveAspectRatio="xMidYMid slice" />}
                  </g>
                  <ellipse className="os-globo" cx={p.cx} cy={p.cy} rx={p.w / 2} ry={p.h / 2} strokeWidth={GLOBO.borde} />
                  <path className="os-nudo" d={`M ${globo.nudo.x - GLOBO.nudo * 0.5} ${globo.nudo.y} L ${globo.nudo.x} ${p.cy + p.h / 2 - 0.4} L ${globo.nudo.x + GLOBO.nudo * 0.5} ${globo.nudo.y} Z`} />
                </g>
              )
            }
            const ventana = (
              <>
                <rect className="os-ventana" x={p.x} y={p.y} width={p.w} height={p.h} />
                {assets[p.foto] && <image href={assets[p.foto]} x={p.x} y={p.y} width={p.w} height={p.h} preserveAspectRatio="xMidYMid slice" />}
              </>
            )
            if (!enPortada) {
              return (
                <g key={`p${fila.centroY}${i}`} clipPath={`url(#${id}-l${fila.centroY}-${i})`}>
                  {ventana}
                </g>
              )
            }
            const n = indices.get(p)
            return (
              <g key={`p${fila.centroY}${i}`} style={{ '--i': n }}>
                <text x={p.x} y={p.y + p.h} className="os-letra os-contorno" fontSize={p.h / PALABRA.capHeight} textLength={p.w} lengthAdjust="spacingAndGlyphs">
                  {p.letra.toUpperCase()}
                </text>
                <g clipPath={`url(#${id}-l${fila.centroY}-${i})`}>
                  <g className="os-llena">{ventana}</g>
                </g>
              </g>
            )
          }),
        )}
      </svg>

      {/* el osito de acuarela, espejado: abajo a la derecha, con el brazo hacia el hilo */}
      {!enPortada && (
        <span className="os-osito" aria-hidden="true" style={{ left: `${OSITO.x}cqw`, top: `${OSITO.y}cqw`, width: `${OSITO.ancho}cqw` }}>
          <Recorte recorte="osito" assets={assets} />
        </span>
      )}

      <span className="os-datos" style={{ left: `${DATOS.x}cqw`, top: `${DATOS.y}cqw`, width: `${DATOS.ancho}cqw`, '--tam-esperamos': `${DATOS.esperamos}cqw`, '--tam-frase': `${DATOS.primerCumple}cqw`, '--tam-fecha': `${DATOS.fecha}cqw`, '--tam-texto': `${DATOS.texto}cqw` }}>
        <span className="os-esperamos">{textos.esperamos}</span>
        <span className="os-frase">{frase}</span>
        <span className="os-fecha">
          <span>
            {diaSemana(evento.fecha)}, {fechaDiaMes(evento.fecha)}
          </span>
          <span>{textos.aLas.replace('{hora}', horaCorta(recepcion.hora))}</span>
        </span>
        <span className="os-lugar-tarjeta">
          <span className="os-lugar-tarjeta__nombre">{recepcion.lugar}</span>
          <span>{recepcion.direccion}</span>
          {recepcion.localidad && <span>{recepcion.localidad}</span>}
        </span>
        {anfitrion && (
          <span className="os-confirma">
            <span>{textos.confirmaleA.replace('{anfitrion}', anfitrion)}</span>
            {telefono && <span>{telefono}</span>}
          </span>
        )}
      </span>
    </span>
  )
}

// Un globito con foto y su hilo, en chico: el adorno de las secciones (máximo uno por sección). `foto` es la clave de la imagen de assets/.
export function GlobitoChico({ tema, foto = 'foto1' }) {
  const src = tema.assets[foto]
  if (!src) return null
  return (
    <span className="os-mini" aria-hidden="true">
      <img className="os-mini__foto" src={src} alt="" width="120" height="120" loading="lazy" decoding="async" />
      <span className="os-mini__hilo" />
    </span>
  )
}
