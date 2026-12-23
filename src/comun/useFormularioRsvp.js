import { useRef, useState } from 'react'
import { guardarRespuesta, useAlmacenDemo } from '../logica/almacenDemo.js'
import { fechaDiaMes } from '../logica/fechas.js'
import { claveRespuesta, respuestaDe } from '../logica/invitados.js'
import { useInvitado } from '../logica/useInvitado.js'
import { campoVisible, cantidadEdades, extrasParaGuardar, totalCupo, validarExtras, valoresIniciales } from './camposRsvp.js'

const MAX_SIN_CODIGO = 4

export const OPCIONES_ASISTE = [
  [true, '¡Sí, vamos!'],
  [false, 'Lamentablemente no podemos'],
]

// Estado de la confirmación: quién responde, qué respondió y si se muestra el resumen o el formulario
export function useFormularioRsvp(evento) {
  const invitado = useInvitado(evento)
  const datos = useAlmacenDemo(evento)
  const guardada = respuestaDe(datos, invitado)
  const [editando, setEditando] = useState(false)
  const [enviado, setEnviado] = useState(false)
  const clave = claveRespuesta(invitado) // usarla como key: el formulario se reinicia al cambiar de invitado

  return {
    invitado,
    guardada,
    enviado,
    clave,
    mostrarResumen: Boolean(guardada) && !editando,
    maximo: invitado ? invitado.lugares : MAX_SIN_CODIGO,
    limite: `Respondé antes del ${fechaDiaMes(evento.fechaLimiteConfirmacion)}.`,
    cambiar: () => {
      setEnviado(false)
      setEditando(true)
    },
    guardar: (respuesta) => {
      guardarRespuesta(evento, clave, respuesta)
      setEnviado(true)
      setEditando(false)
    },
  }
}

// Campos, validación y envío. prefijo: el de las clases del tema, para los ids de los errores.
// Cada campo que pueda fallar lleva data-campo="nombre|asiste|menuOtro" (ahí va el foco).
// campos (opcional): campos extra declarados por el tema (tema.formulario.campos, ver comun/README-formulario.md). Sin ellos el
// comportamiento y lo que se guarda son los de siempre; con ellos el hook devuelve además `extra` y lo guardado suma `extras`.
export function useCamposRsvp({ evento, invitado, inicial, maximo, prefijo, onEnviar, campos }) {
  const menusFijos = evento.menusEspeciales
  const menuInicial = !inicial?.menu ? 'Ninguno' : menusFijos.includes(inicial.menu) ? inicial.menu : 'Otro'
  const [nombre, setNombre] = useState(invitado?.nombre ?? inicial?.nombre ?? '')
  const [asiste, setAsiste] = useState(inicial ? inicial.asiste : null)
  const [cuantos, setCuantos] = useState(Math.min(maximo, inicial?.cuantos || (invitado ? invitado.lugares : 1)))
  const [menu, setMenu] = useState(menuInicial)
  const [menuOtro, setMenuOtro] = useState(menuInicial === 'Otro' ? (inicial?.menu ?? '') : '')
  const [cancion, setCancion] = useState(inicial?.cancion ?? '')
  const [mensaje, setMensaje] = useState(inicial?.mensaje ?? '')
  const [errores, setErrores] = useState({})
  const formulario = useRef(null)
  const extraDefinido = Array.isArray(campos) && campos.length > 0
  const camposExtra = extraDefinido ? campos : []
  const [valores, setValores] = useState(() => valoresIniciales(camposExtra, inicial))
  const camposCupo = camposExtra.filter((c) => c.tipo === 'numero' && c.cupo)
  const cupo = { campos: camposCupo, maximo }

  const enviar = (e) => {
    e.preventDefault()
    const err = {}
    if (!nombre.trim()) err.nombre = 'Escribí tu nombre.'
    if (asiste === null) err.asiste = 'Elegí una opción.'
    if (asiste && menu === 'Otro' && !menuOtro.trim()) err.menuOtro = 'Contanos qué menú necesitás.'
    if (extraDefinido) Object.assign(err, validarExtras(camposExtra, valores, asiste, cupo))
    setErrores(err)
    const primero = Object.keys(err)[0]
    if (primero) {
      formulario.current.querySelector(`[data-campo="${primero === 'extra.cupo' ? `extra.${camposCupo[0]?.id}` : primero}"]`)?.focus()
      return
    }
    // con cupo repartido, "cuántos" es la suma de esos campos (el panel cuenta lugares con ese número)
    const cuantosFinal = extraDefinido && camposCupo.length > 0 ? totalCupo(camposCupo, valores) : cuantos
    onEnviar({
      nombre: nombre.trim(),
      asiste,
      cuantos: asiste ? cuantosFinal : 0,
      menu: asiste ? (menu === 'Otro' ? menuOtro.trim() : menu) : '',
      cancion: cancion.trim(),
      mensaje: mensaje.trim(),
      ...(extraDefinido ? { extras: extrasParaGuardar(camposExtra, valores, asiste) } : {}),
    })
  }

  // Campos extra: los visibles según si asiste, con sus valores y funciones para cambiarlos (sin estilos: ver comun/CamposRsvpExtra.jsx)
  const extra = extraDefinido
    ? {
        campos: camposExtra.filter((c) => campoVisible(c, asiste)),
        valores,
        cupo: { campos: camposCupo, maximo, usado: totalCupo(camposCupo, valores) },
        cantidadEdades: (c) => cantidadEdades(c, valores),
        cambiar: (id, valor) => setValores((v) => ({ ...v, [id]: valor })),
        cambiarEdad: (id, i, valor) =>
          setValores((v) => {
            const lista = [...(v[id] ?? [])]
            lista[i] = valor
            return { ...v, [id]: lista }
          }),
      }
    : null

  const idError = (campo) => `${prefijo}-err-${campo}`
  const invalido = (campo) => ({ 'aria-invalid': Boolean(errores[campo]), 'aria-describedby': errores[campo] ? idError(campo) : undefined })

  return {
    formulario,
    menusFijos,
    nombre,
    setNombre,
    asiste,
    setAsiste,
    cuantos,
    setCuantos,
    menu,
    setMenu,
    menuOtro,
    setMenuOtro,
    cancion,
    setCancion,
    mensaje,
    setMensaje,
    extra,
    errores,
    idError,
    invalido,
    enviar,
  }
}
