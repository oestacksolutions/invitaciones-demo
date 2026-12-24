# Unicornio y arcoíris

Tarjeta de cumpleaños infantil (categoría `infantil`, catálogo "Cumpleaños infantiles"). Referencia: `docs/referencia/unicornio-arcoiris-referencia.jpg`.

**Concepto:** papel recortado en capas, como un libro desplegable. Un arcoíris pastel detrás, un unicornio a la izquierda que abraza el
número de la edad, nubes abajo, un manojo de globos arriba a la derecha, flores a los costados y estrellas y corazones sueltos. Cada pieza
lleva su sombra de papel (dos sombras suaves superpuestas). Rosa, celeste, lila, amarillo y menta sobre crema rosado, con dorado en bordes
y filetes. Títulos en Prata (mayúsculas espaciadas), frases en Dancing Script, textos en Quicksand y la edad en Fredoka.

**Estado:** solo la base. El tema **no está registrado** en `src/temas/index.js` y no tiene portadas ni secciones: `Portada.jsx` es un botón
simple y todas las claves de `secciones` apuntan a `secciones/Pendiente.jsx`. Se construyen en las tareas siguientes (plano en `composicion.js`).

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos), `eventoDemo` y `formulario.campos`.
- `tema.css`: variables `--t-*` y `--panel-*` bajo `[data-tema="unicornio-arcoiris"]`. Es el único lugar con colores en hexadecimal.
- `NumeroPapel.jsx` (estilos en `secciones/base.css`): la edad como número de papel recortado. Creado, todavía sin usar.
- `secciones/base.css` (y `premium.css`, `pro.css`): estilos de las secciones (por ahora solo el número).
- `composicion.js`: posiciones de la tapa, estrellas y corazones sueltos, fila de datos, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, foto y papel (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-papel` | `#fbf0ea` | fondo de la invitación (crema rosado) |
| `--t-crema` | `#fffaf6` | tarjetas y bloques claros; texto sobre frambuesa |
| `--t-texto-frambuesa` | `#b24a68` | texto: 4,6:1 sobre el fondo, 5,0:1 sobre la crema; la crema sobre él da 5,0:1 |
| `--t-texto-suave` | `#85596a` | texto secundario: 5,2:1 sobre el fondo, 5,6:1 sobre la crema |
| `--t-texto-cinta` | `#a8435f` | solo "añito" sobre la cinta: 5,0:1 |
| `--t-dorado` | `#c9a24f` | solo adornos, bordes y filetes: nunca texto (2,1:1) |
| `--t-rosa` `--t-celeste` `--t-lila` `--t-amarillo` `--t-menta` | `#f4c6d0` `#bcdcef` `#d8c8ee` `#f7e3a6` `#cfe9d9` | pasteles: adornos, rellenos y paleta. Nunca texto frambuesa encima (3,3 a 4,1:1) |

`--t-sombra-papel` (objetos) y `--t-sombra-recorte` (recortes con alpha) son las sombras de papel en dos capas.

## NumeroPapel

`<NumeroPapel edad={evento.edad} tema={tema} ancho="44cqw" />`: la edad en Fredoka enorme con relleno rosa pastel, borde dorado y la
sombra de papel en tres capas desplazadas; un corazoncito dorado, la corona (`assets/corona.webp`) apoyada arriba y la cinta
(`assets/cinta.webp`) cruzándolo abajo con "añito" o "añitos" según la edad (Dancing Script frambuesa). Todo se mide en `em` a partir de
`--ua-numero-ancho`. La cinta es un banderín crema con colas en V. Lo de "añito" sobre ella es la única excepción a "nada de texto sobre un recorte":
medido sobre su color real (centro `#fcecdc`, de `#ece3d6` a `#f9eede` según el relieve) la frambuesa da 4,5:1 de media pero 4,1:1 en lo
más sombreado, así que el texto usa `--t-texto-cinta` (`#a8435f`: 5,0:1 en el centro, 4,5:1 en lo más oscuro).

## Evento demo

`eventoDemo` en `tema.js` ajusta el evento de la categoría infantil (ver `src/eventos/README.md`): Martina cumple 1 (`edad: 1`), sábado 12 de
junio de 2027, de 16 a 19 h en el Salón Mundo Arcoíris (un solo lugar), hora de retiro, programa infantil, talles, datos de "Todo sobre mí" y
"Para los papás". **Frase de la tapa** editable: por defecto "¡Te invitamos al cumple de nuestra princesa!"; se cambia solo la palabra
(`evento.apodo`) o la frase entera (`evento.fraseTapa`, que tiene prioridad). Se arma con `fraseDeTapa(evento, textos)` en `composicion.js`.

## Formulario

`tema.formulario.campos` declara los mismos campos infantiles que Nubes y calesita (adulto responsable, chicos y adultos con cupo
repartido, edades de los chicos, alergias o restricciones y mensaje para la cumpleañera). Ver `src/comun/README-formulario.md`.

## Secciones

Las mismas claves y el mismo contenido por plan que Nubes y calesita (tabla en su README y detalle en `composicion.js`).

## Portadas

- **Estándar:** portada propia "El teatrito de papel" (`Portada.jsx` + `Portada.css`, clases `ua-tt*`): cortinas de papel, banderines, cartel colgado, edad y escena en capas; fundido (600 ms) hacia la tapa, también con reduced-motion. Premium y Pro con reduced-motion siguen con la portada de antes (cabecera + escena).
- **Premium "Se arma el arcoíris":** las piezas entran una a una (el arcoíris se arma por franjas, las nubes y las flores asoman, llega el unicornio y la edad hace pop) y se funde en la tapa.
- **Pro "Un globo para vos":** un globo baja con una etiqueta "Para {nombre}" ("Para vos" sin código); al tocar, la etiqueta se suelta, el globo sube y sigue la de Premium.
