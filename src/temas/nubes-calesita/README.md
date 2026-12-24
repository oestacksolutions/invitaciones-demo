# Nubes y calesita

Tarjeta de cumpleaños infantil (categoría `infantil`, catálogo "Cumpleaños infantiles"). Referencia: `docs/referencia/nubes-calesita-referencia.jpg`.

**Concepto:** bordado en relieve de mostacillas y perlas sobre papel rosado. Nubes rosas y crema en las esquinas, un globo
aerostático, una calesita con su caballito, estrellas fugaces y perlas sueltas. Rosa empolvado, crema y dorado. Títulos y el
nombre en Ephesis; textos, versalitas y números en Cormorant Garamond (cifras lining), con la edad en Cormorant muy grande.

**Estado:** planes Estándar y Premium hechos y tema registrado en `src/temas/index.js`. Premium: portada "Llega el globo" (`Portada.jsx` y
`Portada.css`), cuenta regresiva "¡Falta poquito!", "Así va a ser la fiesta", "Todo sobre mí" con la playlist, "Agendar", íconos en "¿Cómo venir?",
cajita musical (solo con `assets/musica.mp3`) y animaciones (`secciones/premium.css`). Pro: `hospedaje`, `mesa` y `album` son marcadores con solo el título
(`secciones/Esqueleto.jsx`) y faltan su portada "Tu calesita", los pases, el formulario infantil y la alcancía. El plano está en `composicion.js`.

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos) y `eventoDemo`.
- `tema.css`: variables `--t-*` y `--panel-*` bajo `[data-tema="nubes-calesita"]`. Es el único lugar con colores en hexadecimal.
- `secciones/base.css` (y `premium.css`, `pro.css`): estilos de las secciones.
- `composicion.js`: collage de la tapa, perlas, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, foto y papel (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-papel` | `#fbeee9` | fondo de la invitación |
| `--t-crema` | `#fbf6ef` | tarjetas y bloques claros; texto sobre rosa oscuro |
| `--t-beige` | `#e9d6bf` | filetes, bordes y fondos suaves |
| `--t-rosa` | `#e8b4bc` | fondos y adornos (nubes, perlas): nunca texto (1,6:1) |
| `--t-dorado` | `#c9a46a` | solo adornos y filetes: nunca texto (2,1:1) |
| `--t-texto-rosa` | `#8a4a5a` | texto: 5,8:1 sobre el papel, 6,1:1 sobre la crema, 4,6:1 sobre el beige |

Paleta de la fiesta (dress code): rosa, crema y dorado.

## Evento demo

`eventoDemo` en `tema.js` ajusta el evento de la categoría infantil (ver `src/eventos/README.md`): Emma cumple 1 (`edad: 1`),
sábado 15 de mayo de 2027, de 15 a 18 h en el Salón Nubecitas (un solo lugar), programa infantil, talles (`talles`), datos de
"Todo sobre mí" (`todoSobreMi`) y "Para los papás" (`hospedaje`). Todo es editable.

## Secciones (reinterpretadas para infantil)

| Clave | Estándar | Premium | Pro |
|---|---|---|---|
| `bienvenida` | "¡Emma cumple 1!" con la edad enorme + texto de los papás | igual | suma "¡Hola, {nombre}!" y los pases |
| `cuentaRegresiva` | | "Faltan… para la fiesta" | igual |
| `lugar` | "Dónde y cuándo": horario de inicio y fin + Ver ubicación | suma calendario | igual |
| `programa` | | "Así va a ser la fiesta" | igual |
| `historia` | | "Todo sobre mí" con foto y datos | igual |
| `dresscode` | "¿Cómo venir?" (texto) + paleta | suma íconos | igual |
| `hospedaje` | | | "Para los papás": estacionamiento, cambiador, rincón de descanso |
| `mesa`, `album` | | | igual que en los otros temas |
| `regalos` | alias/CBU + talles de ropa y calzado | igual | suma la alcancía (chanchito) |
| `confirmacion` | "¿Venís a jugar?" + WhatsApp "¡Voy!" / "No podemos ir" | igual | formulario infantil |

Premium suma además playlist, música (cajita musical) y animaciones. Pro suma el formulario infantil (adulto responsable,
cantidad de chicos y de adultos hasta el cupo, edades, alergias o restricciones, mensaje para la cumpleañera), la alcancía y los íconos animados.

## Portadas

- **Estándar:** portada propia "El cofre bordado" (`Portada.jsx` + `Portada.css`, clases `nc-cf*`): tarjeta bordada con doble borde de mostacillas sobre una escena en capas; fundido (600 ms) hacia la tapa, también con reduced-motion. Premium y Pro con reduced-motion siguen con la portada de antes (escena + cabecera).
- **Premium "Llega el globo":** el globo baja con un balanceo suave, las nubes se acomodan y aparece la tapa.
- **Pro "Tu calesita":** la calesita gira con el caballito y un cartelito dice "Para {nombre}"; al tocarlo cae y sigue la de Premium.
