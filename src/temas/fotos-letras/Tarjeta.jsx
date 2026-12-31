import { fechaDiaMes } from '../../logica/fechas.js'
import { COLUMNA_DERECHA as D, LETRA, TARJETA, franjasDeFotos } from './composicion.js'
import { edadEnPalabras, fotosParaLetras, letrasDeEdad } from './edad.js'
import { horaCorta } from './secciones/hora.js'

// La tarjeta: el corazón del tema, idéntica a la referencia (docs/referencia/fotos-letras-referencia.jpg). Tarjeta blanca con margen blanco,
// proporción vertical (TARJETA.proporcion) y dos columnas. A la izquierda, una franja de foto por cada letra de la edad en palabras
// (letrasDeEdad: "uno" → u-n-o), con la letra en Yellowtail blanca abajo a la derecha. A la derecha, centrado: la torta, el nombre, "CUMPLE UNO",
// "Te esperamos para festejar", el bloque de la fecha (día grande, línea vertical y "SÁBADO / 15 de mayo / a las 15 h"), la dirección en dos
// líneas y "Confirmale a Caro" (con el número si existe VITE_WHATSAPP).
// Todo se mide en cqw de la propia tarjeta (container-type en base.css): se ve igual a cualquier ancho. Lleva solo <span> para poder ir
// dentro de un botón (la portada); `como` cambia la etiqueta del nombre (en la tapa es el h1). Posiciones en composicion.js (COLUMNA_*, LETRA).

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

export default function Tarjeta({ evento, tema, como: Nombre = 'span', clase = '' }) {
  const { textos, assets } = tema
  const nombre = evento.nombres[0]
  const letras = letrasDeEdad(evento.edad)
  const fotos = fotosParaLetras(letras, evento.galeria)
  const franjas = franjasDeFotos(letras.length)
  const dia = Number(evento.fecha.split('-')[2])
  const anfitrion = evento.anfitriones?.[0]
  const telefono = telefonoLindo(import.meta.env.VITE_WHATSAPP)
  const { recepcion } = evento
  // el nombre se achica si es largo, para que entre en la columna derecha
  const tamNombre = Math.min(D.nombre.tam, (D.ancho - 2) / (nombre.length * 0.43))
  const y = (pct) => ({ top: `${pct}%` })

  return (
    <span className={`fl-tarjeta ${clase}`} style={{ aspectRatio: `1 / ${TARJETA.proporcion}` }}>
      <span className="fl-fotos" aria-hidden="true">
        {fotos.map(({ letra, foto }, i) => (
          <span key={i} className="fl-franja" style={{ top: `${franjas[i].y}%`, height: `${franjas[i].alto}%`, '--i': i }}>
            <span className="fl-franja__marco">{assets[foto] && <img className="fl-franja__foto" src={assets[foto]} alt="" width="900" height="675" decoding="async" />}</span>
            <span className="fl-franja__letra" aria-hidden="true" style={{ fontSize: `${(franjas[i].alto * TARJETA.proporcion * LETRA.tam).toFixed(2)}cqw`, right: `${LETRA.derecha}%`, bottom: `${LETRA.abajo}%` }}>
              {letra}
            </span>
          </span>
        ))}
      </span>
      <span className="fl-der" style={{ '--fl-centro': `${D.centro}%`, '--fl-ancho': `${D.ancho}cqw` }}>
        {assets.torta && <img className="fl-torta" src={assets.torta} alt="" width="480" height="621" style={{ ...y(D.torta.y), width: `${D.torta.ancho}cqw` }} decoding="async" />}
        <Nombre className="fl-nombre" style={{ ...y(D.nombre.y), fontSize: `${tamNombre.toFixed(2)}cqw` }}>
          {nombre}
        </Nombre>
        <span className="fl-cumple" style={{ ...y(D.cumple.y), '--tam': `${D.cumple.tam}cqw` }}>
          {textos.cumple} {edadEnPalabras(evento.edad)}
        </span>
        <span className="fl-frase" style={{ ...y(D.frase.y), fontSize: `${D.frase.tam}cqw` }}>
          {textos.esperamos}
        </span>
        <span className="fl-fecha" style={{ ...y(D.fecha.y), '--tam': `${D.fecha.texto}cqw`, '--dia': `${D.fecha.dia}cqw`, '--linea': `${D.fecha.linea * TARJETA.proporcion}cqw` }}>
          <span className="fl-fecha__dia">{dia}</span>
          <span className="fl-fecha__linea" aria-hidden="true" />
          <span className="fl-fecha__texto">
            <span className="fl-fecha__semana">{diaSemana(evento.fecha)}</span>
            <span>{fechaDiaMes(evento.fecha)}</span>
            <span>{textos.aLas.replace('{hora}', horaCorta(recepcion.hora))}</span>
          </span>
        </span>
        <span className="fl-direccion" style={{ ...y(D.direccion.y), '--tam': `${D.direccion.tam}cqw` }}>
          <span>{recepcion.direccion}</span>
          {recepcion.localidad && <span>{recepcion.localidad}</span>}
        </span>
        {anfitrion && (
          <span className="fl-confirma" style={{ ...y(D.confirmacion.y), '--tam': `${D.confirmacion.tam}cqw` }}>
            <span>{textos.confirmaleA.replace('{anfitrion}', anfitrion)}</span>
            {telefono && <span>{telefono}</span>}
          </span>
        )}
      </span>
    </span>
  )
}

// Una franja de foto con su letra, en chico: el adorno de las secciones (máximo uno por sección). `i` es la posición de la letra en la edad.
// Pro: `letra` pone otro texto ("¡sí!") o un corazón ("♥", dibujado) y `foto` otra imagen (la clave de assets/, por ejemplo "foto4").
export function FranjaChica({ evento, tema, i = 0, letra: propia, foto: otraFoto }) {
  const letras = letrasDeEdad(evento.edad)
  const fotos = fotosParaLetras(letras, evento.galeria)
  const { letra, foto } = fotos[i % fotos.length]
  const src = tema.assets[otraFoto ?? foto]
  if (!src) return null
  const texto = propia ?? letra
  return (
    <span className={`fl-mini${texto.length > 1 && texto !== '♥' ? ' fl-mini--palabra' : ''}`} aria-hidden="true" data-aparece>
      <img className="fl-mini__foto" src={src} alt="" width="900" height="675" loading="lazy" decoding="async" />
      {texto === '♥' ? (
        <svg className="fl-mini__corazon fl-mini__letra" viewBox="0 0 24 22" aria-hidden="true" focusable="false">
          <path d="M12 21C3 14.6 1.6 8.6 5.6 5.4C8.4 3.2 11 5 12 7C13 5 15.6 3.2 18.4 5.4C22.4 8.6 21 14.6 12 21Z" />
        </svg>
      ) : (
        <span className="fl-mini__letra" aria-hidden="true">
          {texto}
        </span>
      )}
    </span>
  )
}
