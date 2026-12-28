// La edad en palabras y en letras: "ONE" en la referencia, "UNO" aquí. Las letras van una sobre cada foto de la columna de fotos.
const PALABRAS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez']

// 1 -> "uno" … 10 -> "diez" (en minúsculas: el CSS la pasa a mayúsculas en "CUMPLE UNO"). Pasada la lista (o un valor raro)
// devuelve la cifra ("11") para no mostrar nada roto.
export const edadEnPalabras = (edad) => {
  const n = Number(edad)
  return Number.isInteger(n) && n >= 0 && n < PALABRAS.length ? PALABRAS[n] : String(edad)
}

// 1 -> ["u", "n", "o"], 4 -> ["c", "u", "a", "t", "r", "o"]. Pasada la lista devuelve las cifras (11 -> ["1", "1"]).
export const letrasDeEdad = (edad) => edadEnPalabras(edad).split('')

// Una foto para cada letra: [{ letra: "u", foto: "foto1" }, …]. `galeria` es evento.galeria (cada ítem con su `src`, la clave de la
// imagen de assets/) o una lista de claves; si hay más letras que fotos, se repiten desde la primera.
export const fotosParaLetras = (letras, galeria) => {
  const fotos = (galeria ?? []).map((f) => (typeof f === 'string' ? f : f?.src)).filter(Boolean)
  return letras.map((letra, i) => ({ letra, foto: fotos.length ? fotos[i % fotos.length] : null }))
}
