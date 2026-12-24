// Edad en palabras para el encabezado ("MARTINA CUMPLE UNO") y texto del sello redondo.
const PALABRAS = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez']

// 1 -> "UNO" … 10 -> "DIEZ". Pasada la lista (o un valor raro) devuelve la cifra ("11") para no mostrar nada roto.
export const edadEnPalabras = (edad) => {
  const n = Number(edad)
  return Number.isInteger(n) && n >= 0 && n < PALABRAS.length ? PALABRAS[n].toUpperCase() : String(edad)
}

// El sello: "Mi primer añito" con 1 año; con otra edad, "¡Cumplo {n}!" (textos.selloPrimero y textos.selloEdad). Si el evento trae
// su propio texto (evento.sello), se usa ese.
export const textoSello = (edad, textos, propio) => propio || (Number(edad) === 1 ? textos.selloPrimero : textos.selloEdad.replace('{n}', edad))
