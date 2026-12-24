# Osito aviador

Tarjeta de cumpleaños infantil (categoría `infantil`, catálogo "Cumpleaños infantiles"), la primera de varón. Referencia: `docs/referencia/osito-aviador-referencia.jpg`.

**Concepto:** acuarela celeste y lavanda. Un osito aviador en su avioncito, nubes de acuarela y estrellitas doradas. La tapa es una foto con
marco beige fino y nubes en las esquinas, con el osito delante, abajo a la derecha. El nombre va en Caveat Brush, los textos, la fecha y las
cifras en Cormorant Garamond (números lining) y los logros del año en Caveat, como escritos a mano dentro de nubes unidas por una línea
punteada con estrellas. Lavanda, blanco, beige y celeste, con azul noche para el texto y dorado solo en estrellas y adornos.

**Estado:** solo la base. El tema **no está registrado** en `src/temas/index.js` y no tiene portadas ni secciones: `Portada.jsx` es un botón
simple y todas las claves de `secciones` apuntan a `secciones/Pendiente.jsx`. Se construyen en las tareas siguientes (plano en `composicion.js`).

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos), `eventoDemo` y `formulario.campos`.
- `tema.css`: variables `--t-*` y `--panel-*` bajo `[data-tema="osito-aviador"]`. Es el único lugar con colores en hexadecimal.
- `secciones/base.css` (y `premium.css`, `pro.css`): estilos de las secciones (por ahora vacíos).
- `composicion.js`: posiciones de la tapa y las estrellas sueltas, fila de datos, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, fotos y fondos (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-fondo-lavanda` | `#f1f2fb` | fondo de la invitación |
| `--t-blanco` | `#ffffff` | tarjetas y bloques claros |
| `--t-texto-noche` | `#2c3350` | texto (azul noche): 11,1:1 sobre el fondo, 12,4:1 sobre el blanco |
| `--t-texto-suave` | `#555a7c` | texto secundario: 6,0:1 sobre el fondo, 6,7:1 sobre el blanco, 4,8:1 sobre el beige |
| `--t-boton` | `#b4bde0` | botones (lavanda azulado) con texto azul noche: 6,7:1 |
| `--t-beige` `--t-celeste` | `#e8d9c4` `#cfe3f3` | marco de las fotos, paleta y rellenos; el texto azul noche sobre ellos da 8,9:1 y 9,4:1 |
| `--t-dorado` | `#d9b36a` | solo estrellas y adornos: nunca texto (1,8:1) |

`--t-sombra-suave` (objetos) y `--t-sombra-recorte` (recortes con alpha) son las sombras suaves. Paleta de dress code: celeste, beige y crema.

## Tipografías

Caveat Brush (títulos y nombre), Cormorant Garamond 400/500/600 con números lining (textos, fecha y cifras) y Caveat (textos a mano de los logros).
Variables `--t-fuente-titulo`, `--t-fuente-nombres`, `--t-fuente-texto`, `--t-fuente-numero` y `--t-fuente-mano`.

## Evento demo

`eventoDemo` en `tema.js` ajusta el evento de la categoría infantil (ver `src/eventos/README.md`): Benja cumple 1 (`edad: 1`), sábado 3 de
julio de 2027, de 16 a 19 h en el Café Nube Blanca (un solo lugar), hora de retiro, programa infantil, talles, **logros del año**
(`evento.logros`, editable), **lista de deseos** (`evento.listaDeseos`, url de ejemplo) y "Para los papás". El texto de bienvenida es
en primera persona del cumpleañero y es editable (`evento.fraseBienvenida`).

## Formulario

`tema.formulario.campos` declara los mismos campos infantiles que Nubes y calesita y Unicornio y arcoíris (adulto responsable, chicos y adultos
con cupo repartido, edades de los chicos, alergias o restricciones y mensaje para el cumpleañero). Ver `src/comun/README-formulario.md`.

## Portadas

- **Estándar:** portada propia "La postal del cielo" (`Portada.jsx` + `Portada.css`, clases `oa-pp*`): postal de correo aéreo con estampilla, matasellos y estela sobre un cielo de acuarela; fundido (600 ms) hacia la tapa, también con reduced-motion. Premium y Pro con reduced-motion siguen con la portada de antes (escena + cabecera).
- **Premium "Despega el avión":** el avión del osito cruza arrastrando un cartelito y deja una estela punteada; la foto y los textos aparecen detrás.
- **Pro "Un globo con tu nombre":** el osito del globo flota con el cartel "Para {nombre}" ("¡Para vos!" sin código); al tocar, el cartel se suelta y el globo sube.

## Secciones

Las mismas claves y el mismo contenido por plan que Unicornio y arcoíris (detalle en `composicion.js`), con "Mis logros del año" en lugar de
"Todo sobre mí" y la lista de deseos dentro de Regalos.
