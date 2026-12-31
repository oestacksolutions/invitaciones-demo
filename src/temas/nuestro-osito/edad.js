// La edad en palabras, escrita con fotos: "ONE" en la referencia, "UNO" aquí. Cada letra es una ventana con una foto y la "o" es el globo
// redondo (con su hilo hasta la patita del osito). Mismo criterio de edad.js de "fotos-letras", más el globo.
const PALABRAS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez']

// 1 -> "uno" … 10 -> "diez" (en minúsculas; el CSS la pasa a mayúsculas). Pasada la lista (o un valor raro) devuelve la cifra ("11").
export const edadEnPalabras = (edad) => {
  const n = Number(edad)
  return Number.isInteger(n) && n >= 0 && n < PALABRAS.length ? PALABRAS[n] : String(edad)
}

// La palabra de la edad partida en piezas, y cuál de ellas es el globo:
//   - si la palabra tiene una "o", la ÚLTIMA "o" es el globo (uno -> u, n, [o]; dos -> d, [o], s; cuatro -> c, u, a, t, r, [o];
//     cinco -> c, i, n, c, [o]: la "o" es una sola);
//   - si no tiene ninguna ("tres", "seis", "siete", "nueve"…), todas son letras y se agrega un globo al final, sin letra.
// Devuelve { palabra, piezas: [{ letra, globo, extra }], indiceGlobo }. `letra` va en minúscula; en el globo extra es "" (extra: true).
export const armarPalabraConGlobo = (edad) => {
  const palabra = edadEnPalabras(edad)
  const letras = palabra.split('')
  const ultimaO = palabra.lastIndexOf('o')
  const piezas = letras.map((letra, i) => ({ letra, globo: i === ultimaO, extra: false }))
  if (ultimaO === -1) piezas.push({ letra: '', globo: true, extra: true })
  return { palabra, piezas, indiceGlobo: ultimaO === -1 ? piezas.length - 1 : ultimaO }
}

// Una foto para cada pieza: [{ letra, globo, extra, foto }, …]. `galeria` es evento.galeria (cada ítem con su `src`, la clave de la imagen
// de assets/) o una lista de claves. El globo lleva la primera (foto1, cuadrada); las letras, de la segunda en adelante (foto2, foto3,
// foto4, foto5) en orden y repitiéndose si hay más letras que fotos. Si hay una sola foto, todas llevan esa.
export const fotosParaLetras = (piezas, galeria) => {
  const fotos = (galeria ?? []).map((f) => (typeof f === 'string' ? f : f?.src)).filter(Boolean)
  const delGlobo = fotos[0] ?? null
  const deLetras = fotos.length > 1 ? fotos.slice(1) : fotos
  let k = 0
  return piezas.map((p) => {
    if (p.globo) return { ...p, foto: delGlobo }
    const foto = deLetras.length ? deLetras[k % deLetras.length] : null
    k += 1
    return { ...p, foto }
  })
}
