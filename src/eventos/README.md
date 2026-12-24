# Eventos de demo

Un evento de demo por categoría. Los temas y el panel reciben el evento de la categoría de la URL (`/:plan/:categoria/:tema`).

- `index.js`: mapa `{ categoria: evento }` y `eventoDeCategoria(categoria)` (si no existe, devuelve el de casamiento).
- `demo-boda.js`: casamiento (`tipo: 'pareja'`, dos nombres). Es la referencia de la forma del evento.
- `demo-quince.js`, `demo-infantil.js`, `demo-cumple.js`: misma forma, `tipo: 'persona'` (un solo nombre, sin "&"). Usan los mismos códigos `?i=` y las mismas mesas que la boda. No tienen ceremonia aparte: `ceremonia` repite a `recepcion` (los temas lo muestran como un solo bloque "Ubicación"). `demo-quince.js` suma `anfitriones` (los padres).
- `textosCategoria.js`: textos visibles del código compartido que dependen de la categoría (hoy, los del panel: título, botón de la barra de la demo y mensaje de WhatsApp). `textosDeCategoria(categoria)` devuelve los de la categoría o, si no existe, los de casamiento.
- Campos propios de cada evento: `categoria` (clave de la categoría; separa lo guardado en el navegador) y `tipo` (`'pareja'` | `'persona'`).

## Agregar una categoría
1. Sumarla a `categorias` en `src/temas/index.js` (si no está).
2. Copiar `demo-boda.js` a `demo-<categoria>.js`, poner `categoria`, `tipo` y los datos.
3. Importarlo y agregarlo al mapa de `index.js`.
3b. Agregar la categoría a `textosCategoria.js` con `panel.usuarios`, `panel.titulo`, `panel.botonDemo` (por ejemplo "Ver panel de la quinceañera") y `panel.invitacionWa` (con `{nombre}` y `{link}`). Sin esa entrada se usan los de casamiento. Todo texto fijo nuevo del código compartido que dependa del tipo de evento va ahí, nunca escrito en el componente.
4. Los datos guardados (invitados, respuestas, mesas) usan la clave `demo:<categoria>:<nombres>:<fecha>`; la de casamiento queda `demo:<nombres>:<fecha>`.

## Ajustes por tema (`eventoDemo`)
Un tema puede pisar algunos datos del evento de su categoría con `eventoDemo` en su objeto `tema` (en `tema.js`, junto a `id`, `secciones`, etc.). Es un objeto parcial con la misma forma que los de esta carpeta: nombres, iniciales, edad (infantil), fecha, recepcion, ceremonia, fraseBienvenida, etc.

```js
const tema = {
  id: 'mi-tema',
  // ...
  eventoDemo: { nombres: ['Mili'], edad: 6, recepcion: { lugar: 'Salón Arcoíris' } },
}
```

- `Demo.jsx` y `Panel.jsx` usan `eventoParaTema(categoria, tema)` (en `index.js`): el evento de la categoría con esos campos pisados.
- Merge superficial; en objetos anidados (`recepcion`, `ceremonia`, `dressCode`…) se mezcla un nivel, así que alcanza con indicar los campos que cambian. Los arreglos (`programa`, `galeria`…) se reemplazan enteros.
- Los datos guardados en el navegador usan nombres y fecha del evento resultante: si el tema cambia nombres o fecha, sus invitados de demo quedan aparte de los de otros temas.
- Si el tema no define `eventoDemo`, todo queda como antes.
- `edad` (número) está en `demo-infantil.js`.
