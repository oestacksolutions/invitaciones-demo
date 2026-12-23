import { EDAD_MAX, EDAD_MIN, opcionesDeCampo } from './camposRsvp.js'

// Campos extra del formulario de confirmación (los que declara el tema en tema.formulario.campos), sin estilos propios:
// usa las clases que ya tiene el formulario del tema (`${prefijo}-campo`, `${prefijo}-inp`, `${prefijo}-error`, `${prefijo}-ayuda`).
// `extra`, `errores`, `idError` e `invalido` salen de useCamposRsvp. Si el tema no declara campos, extra es null y no se muestra nada.
// Va dentro del <form>, típicamente donde hoy van "Cantidad de personas" y "Restricciones".
export default function CamposRsvpExtra({ extra, errores, idError, invalido, prefijo }) {
  if (!extra || extra.campos.length === 0) return null
  const { campos, valores, cupo } = extra
  const ultimoCupo = cupo.campos.at(-1)?.id
  const error = (clave) =>
    errores[clave] && (
      <p id={idError(clave)} className={`${prefijo}-error`} role="alert">
        {errores[clave]}
      </p>
    )

  return (
    <>
      {campos.map((c) => {
        const id = `${prefijo}-rsvp-extra-${c.id}`
        const clave = `extra.${c.id}`
        const ayuda = c.ayuda && <p className={`${prefijo}-ayuda`}>{c.ayuda}</p>
        let control = null
        if (c.tipo === 'lista-edades') {
          const n = extra.cantidadEdades(c)
          return (
            <fieldset key={c.id} className={`${prefijo}-campo`}>
              <legend>{c.etiqueta}</legend>
              {ayuda}
              {n === 0 && <p className={`${prefijo}-ayuda`}>Indicá cuántos son para anotar sus edades.</p>}
              {Array.from({ length: n }, (_, i) => (
                <div key={i} className={`${prefijo}-campo`}>
                  <label htmlFor={`${id}-${i}`}>Chico {i + 1}</label>
                  <input
                    id={`${id}-${i}`}
                    data-campo={`${clave}.${i}`}
                    className={`${prefijo}-inp`}
                    type="number"
                    inputMode="numeric"
                    min={c.min ?? EDAD_MIN}
                    max={c.max ?? EDAD_MAX}
                    value={valores[c.id]?.[i] ?? ''}
                    onChange={(e) => extra.cambiarEdad(c.id, i, e.target.value)}
                    {...invalido(`${clave}.${i}`)}
                  />
                  {error(`${clave}.${i}`)}
                </div>
              ))}
            </fieldset>
          )
        }
        if (c.tipo === 'select') {
          control = (
            <select id={id} data-campo={clave} className={`${prefijo}-inp`} value={valores[c.id] ?? ''} onChange={(e) => extra.cambiar(c.id, e.target.value)} {...invalido(clave)}>
              <option value="">Elegí una opción</option>
              {opcionesDeCampo(c).map((o) => (
                <option key={o.valor} value={o.valor}>
                  {o.texto}
                </option>
              ))}
            </select>
          )
        } else if (c.tipo === 'textarea') {
          control = <textarea id={id} data-campo={clave} className={`${prefijo}-inp`} rows={3} maxLength={c.maxLength ?? 300} value={valores[c.id] ?? ''} onChange={(e) => extra.cambiar(c.id, e.target.value)} {...invalido(clave)} />
        } else if (c.tipo === 'numero') {
          // en el cupo repartido, el máximo de cada campo es lo que deja libre el resto
          const max = c.cupo ? cupo.maximo - (cupo.usado - (Number(valores[c.id]) || 0)) : c.max
          control = (
            <input id={id} data-campo={clave} className={`${prefijo}-inp`} type="number" inputMode="numeric" min={c.min ?? 0} max={max} value={valores[c.id] ?? ''} onChange={(e) => extra.cambiar(c.id, e.target.value)} {...invalido(clave)} />
          )
        } else {
          control = <input id={id} data-campo={clave} className={`${prefijo}-inp`} type="text" autoComplete="off" maxLength={c.maxLength ?? 100} value={valores[c.id] ?? ''} onChange={(e) => extra.cambiar(c.id, e.target.value)} {...invalido(clave)} />
        }
        return (
          <div key={c.id} className={`${prefijo}-campo`}>
            <label htmlFor={id}>{c.etiqueta}</label>
            {control}
            {ayuda}
            {error(clave)}
            {c.id === ultimoCupo && (
              <>
                <p className={`${prefijo}-ayuda`}>
                  Lugares reservados: {cupo.maximo}. Ya anotaste {cupo.usado}.
                </p>
                {error('extra.cupo')}
              </>
            )}
          </div>
        )
      })}
    </>
  )
}
