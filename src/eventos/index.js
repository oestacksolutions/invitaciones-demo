import demoBoda from './demo-boda.js'
import demoQuince from './demo-quince.js'
import demoInfantil from './demo-infantil.js'
import demoCumple from './demo-cumple.js'

// Un evento de demo por categoría (la clave es la de src/temas/index.js)
export const eventos = {
  casamiento: demoBoda,
  quince: demoQuince,
  infantil: demoInfantil,
  cumpleanos: demoCumple,
}

// El evento de la categoría de la URL; si no existe, el de casamiento
export const eventoDeCategoria = (categoria) => (Object.hasOwn(eventos, categoria) ? eventos[categoria] : demoBoda)

const esObjeto = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

// Pisa campos del evento con los del tema: merge superficial y, en objetos anidados (recepcion, ceremonia, dressCode…), merge de un nivel.
// Los arreglos (programa, galeria…) se reemplazan enteros.
const combinar = (base, extra) => {
  const salida = { ...base }
  for (const [clave, valor] of Object.entries(extra)) {
    salida[clave] = esObjeto(valor) && esObjeto(base[clave]) ? { ...base[clave], ...valor } : valor
  }
  return salida
}

// Un evento por (tema, categoría): se guarda para que la referencia sea siempre la misma entre renders.
const combinados = new WeakMap()

// El evento de la categoría con los campos que el tema pise en tema.eventoDemo (opcional). Sin eventoDemo, devuelve el evento tal cual.
export const eventoParaTema = (categoria, tema) => {
  const base = eventoDeCategoria(categoria)
  const extra = tema?.eventoDemo
  if (!esObjeto(extra)) return base
  let porBase = combinados.get(tema)
  if (!porBase) {
    porBase = new Map()
    combinados.set(tema, porBase)
  }
  if (!porBase.has(base)) porBase.set(base, combinar(base, extra))
  return porBase.get(base)
}
