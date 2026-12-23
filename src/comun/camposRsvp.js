// Campos extra configurables del formulario de confirmación (ver README-formulario.md). Lógica pura, sin React ni estilos.
//
// Un campo: { id, tipo, etiqueta, requerido, min, max, opciones, ayuda, ... }
//   tipo 'texto' | 'numero' | 'select' | 'textarea' | 'lista-edades'
//   cupo: true            (numero) participa del "cupo repartido": la suma de todos los campos con cupo no puede superar el cupo del invitado
//   cantidadDe: '<id>'    (lista-edades) id del campo número que dice cuántos chicos son; genera una edad (0-17) por cada uno
//   siempre: true         el campo también se pide si el invitado no asiste (por defecto solo se pide a quien asiste)
//   maxLength             (texto, textarea) largo máximo
// Los valores viven en un objeto { [id]: valor }; el de una lista-edades es un arreglo de textos (uno por chico).

export const EDAD_MIN = 0
export const EDAD_MAX = 17

export const campoVisible = (campo, asiste) => asiste !== false || Boolean(campo.siempre)

const opcionesDe = (campo) => (campo.opciones ?? []).map((o) => (typeof o === 'object' ? o : { valor: o, texto: o }))
export const opcionesDeCampo = opcionesDe

// Cantidad de edades que pide una lista-edades según el valor actual del campo número al que apunta
export const cantidadEdades = (campo, valores) => {
  const n = Math.trunc(Number(valores[campo.cantidadDe]))
  return Number.isFinite(n) && n > 0 ? Math.min(n, 20) : 0
}

// Valores iniciales: lo ya guardado (inicial.extras, una lista de { id, valor }) o el valor por defecto de cada campo
export function valoresIniciales(campos, inicial) {
  const guardados = Object.fromEntries((inicial?.extras ?? []).map((e) => [e.id, e.valor]))
  const valores = {}
  for (const c of campos) {
    const g = guardados[c.id]
    if (c.tipo === 'lista-edades') valores[c.id] = Array.isArray(g) ? g.map(String) : []
    else if (c.tipo === 'numero') valores[c.id] = g !== undefined ? String(g) : String(c.inicial ?? c.min ?? 0)
    else if (c.tipo === 'select') valores[c.id] = g ?? c.inicial ?? ''
    else valores[c.id] = g ?? ''
  }
  return valores
}

const etiquetaDe = (c) => c.etiqueta ?? c.id

// Valida los campos visibles. Devuelve { errores } con claves "extra.<id>", "extra.<id>.<i>" (edades) y "extra.cupo".
export function validarExtras(campos, valores, asiste, cupo) {
  const errores = {}
  // cupo repartido: la suma no supera el cupo del invitado (y, si asiste, tiene que venir alguien).
  // Su error se agrega justo después del último campo del cupo, para que el foco vaya en el orden del formulario.
  const validarCupo = () => {
    const total = totalCupo(cupo.campos, valores)
    const nombres = cupo.campos.map((c) => c.etiqueta?.toLowerCase() ?? c.id)
    const lista = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} y ${nombres.at(-1)}` : nombres[0]
    const hayErrorPropio = cupo.campos.some((c) => errores[`extra.${c.id}`])
    if (total > cupo.maximo) errores['extra.cupo'] = `Entre ${lista} pueden ser hasta ${cupo.maximo} (los lugares reservados para vos). Ahora sumaste ${total}.`
    else if (total < 1 && !hayErrorPropio) errores['extra.cupo'] = `Indicá al menos una persona entre ${lista}.`
  }
  const ultimoCupo = asiste && cupo.campos.length > 0 ? cupo.campos.at(-1).id : null
  for (const c of campos.filter((x) => campoVisible(x, asiste))) {
    const clave = `extra.${c.id}`
    const v = valores[c.id]
    if (c.tipo === 'lista-edades') {
      const n = cantidadEdades(c, valores)
      for (let i = 0; i < n; i++) {
        const t = String(v?.[i] ?? '').trim()
        const edad = Number(t)
        if (t === '' || !Number.isInteger(edad) || edad < (c.min ?? EDAD_MIN) || edad > (c.max ?? EDAD_MAX)) errores[`${clave}.${i}`] = `Escribí la edad del chico ${i + 1} (de ${c.min ?? EDAD_MIN} a ${c.max ?? EDAD_MAX}).`
      }
    } else if (c.tipo === 'numero') {
      const t = String(v ?? '').trim()
      const n = Number(t)
      const min = c.min ?? 0
      if (t === '') {
        if (c.requerido) errores[clave] = `Completá “${etiquetaDe(c)}”.`
      } else if (!Number.isInteger(n) || n < min || (c.max !== undefined && n > c.max)) {
        errores[clave] = c.max !== undefined ? `“${etiquetaDe(c)}”: ingresá un número entre ${min} y ${c.max}.` : `“${etiquetaDe(c)}”: ingresá un número desde ${min}.`
      }
    } else if (c.tipo === 'select') {
      if (c.requerido && !v) errores[clave] = 'Elegí una opción.'
    } else if (c.requerido && !String(v ?? '').trim()) {
      errores[clave] = `Completá “${etiquetaDe(c)}”.`
    }
    if (c.id === ultimoCupo) validarCupo()
  }
  return errores
}

export const totalCupo = (camposCupo, valores) => camposCupo.reduce((s, c) => s + (Number.isInteger(Number(valores[c.id])) ? Number(valores[c.id]) : 0), 0)

// Lo que se guarda en el registro del invitado: [{ id, etiqueta, valor }] solo con los campos visibles y completos
export function extrasParaGuardar(campos, valores, asiste) {
  const salida = []
  for (const c of campos.filter((x) => campoVisible(x, asiste))) {
    const v = valores[c.id]
    let valor
    if (c.tipo === 'lista-edades') valor = Array.from({ length: cantidadEdades(c, valores) }, (_, i) => Number(v?.[i]))
    else if (c.tipo === 'numero') valor = String(v ?? '').trim() === '' ? undefined : Number(v)
    else valor = String(v ?? '').trim() || undefined
    if (valor === undefined || (Array.isArray(valor) && valor.length === 0)) continue
    salida.push({ id: c.id, etiqueta: etiquetaDe(c), valor })
  }
  return salida
}

// Texto de un valor guardado, para mostrarlo ("3, 5 y 7" para las edades)
export const textoDeValor = (valor) => {
  if (!Array.isArray(valor)) return String(valor)
  return valor.length > 1 ? `${valor.slice(0, -1).join(', ')} y ${valor.at(-1)}` : String(valor[0] ?? '')
}
