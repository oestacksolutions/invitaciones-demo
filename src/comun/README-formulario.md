# Formulario de confirmación configurable

El formulario de confirmación de Pro (`useFormularioRsvp` y `useCamposRsvp`, en `useFormularioRsvp.js`) trae los campos de casamiento:
nombre, asistencia, cantidad hasta el cupo, restricciones, canción y mensaje. Un tema puede **sumar campos propios** declarándolos;
sin declaración todo queda como siempre (lo guardado y el panel no cambian).

## Cómo declarar los campos

En `tema.js`, junto a `secciones` y `textos`:

```js
formulario: {
  campos: [
    { id: 'responsable', tipo: 'texto', etiqueta: 'Adulto responsable', requerido: true, siempre: true },
    { id: 'chicos', tipo: 'numero', etiqueta: 'Chicos', min: 0, cupo: true },
    { id: 'adultos', tipo: 'numero', etiqueta: 'Adultos', min: 0, cupo: true },
    { id: 'edades', tipo: 'lista-edades', etiqueta: 'Edades de los chicos', cantidadDe: 'chicos' },
    { id: 'alergias', tipo: 'textarea', etiqueta: 'Alergias o restricciones alimentarias' },
    { id: 'mensajeCumple', tipo: 'textarea', etiqueta: 'Mensaje para el cumpleañero' },
  ],
},
```

El formulario del tema pasa los campos al hook y dibuja los extra con `CamposRsvpExtra`:

```jsx
const { extra, errores, idError, invalido, ... } = useCamposRsvp({ evento, invitado, inicial, maximo, prefijo: 'xx', onEnviar, campos: tema.formulario?.campos })
...
<CamposRsvpExtra extra={extra} errores={errores} idError={idError} invalido={invalido} prefijo="xx" />
```

`CamposRsvpExtra` no tiene estilos: usa las clases del formulario del tema (`xx-campo`, `xx-inp`, `xx-error`, `xx-ayuda`). Si el tema no declara
`formulario`, `extra` es `null` y no se dibuja nada. Con cupo repartido el tema suele esconder el selector "Cantidad de personas".

## Propiedades de un campo

| Propiedad | Para qué |
|---|---|
| `id` | clave del valor (única) |
| `tipo` | `'texto'`, `'numero'`, `'select'`, `'textarea'` o `'lista-edades'` |
| `etiqueta` | rótulo; también es el nombre que muestra el panel |
| `requerido` | `true`: no se puede enviar vacío |
| `min`, `max` | límites de un `numero` (enteros) o de cada edad (por defecto 0 a 17) |
| `opciones` | para `select`: textos, o `{ valor, texto }` |
| `ayuda` | texto de ayuda debajo del campo |
| `maxLength` | largo máximo de `texto` (100) y `textarea` (300) |
| `inicial` | valor de partida (`numero` empieza en `min` o 0) |
| `siempre` | `true`: también se pide a quien responde que no asiste (por defecto solo se pide a quien asiste) |
| `cupo` | `true` en un `numero`: participa del cupo repartido |
| `cantidadDe` | en `lista-edades`: `id` del campo número que dice cuántos son |

## Cupo repartido

Todos los `numero` con `cupo: true` comparten los lugares del invitado (`invitado.lugares`, o 4 sin código): su suma no puede superarlos
y tiene que haber al menos una persona. Si no, el envío se frena con un mensaje claro ("Entre chicos y adultos pueden ser hasta 2…") y el foco
va al primero. Cada campo limita su `max` a lo que deja libre el resto. Al guardar, `cuantos` es esa suma, así que el panel sigue contando
bien los lugares.

## Lista de edades

Una `lista-edades` con `cantidadDe: 'chicos'` genera tantos campos de edad (número de 0 a 17) como diga el campo `chicos`, y los ajusta
al cambiar la cantidad (conserva lo ya escrito). Cada edad es obligatoria.

## Qué se guarda y dónde se ve

La respuesta se guarda en el mismo registro del invitado (`almacenDemo`) con una lista nueva, solo si el tema declaró campos:

```js
extras: [{ id: 'responsable', etiqueta: 'Adulto responsable', valor: 'Lucía' }, { id: 'edades', etiqueta: 'Edades de los chicos', valor: [3, 6] }, ...]
```

Los campos vacíos no se guardan. El panel muestra cada uno como "Campo: valor" debajo del nombre del invitado (las listas como "3 y 6").
