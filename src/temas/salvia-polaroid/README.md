# Salvia y polaroid

Tarjeta de casamiento (categoría `casamiento`), décima de la serie. Referencia: `docs/referencia/salvia-polaroid-referencia.jpg`.

**Concepto:** scrapbook liviano sobre blanco. Polaroids pegadas con cinta washi, un sobre blanco con lacre dorado, manchas de
acuarela salvia, rosas blancas con eucalipto y cajitas verdes superpuestas (salvia oscuro) con filetes finos. Títulos en
Parisienne; nombres, textos en mayúsculas espaciadas, fecha y números en Cormorant Garamond (cifras lining); y Caveat para lo
escrito a mano (leyendas de polaroid, "Para {nombre}").

**Estado:** los tres planes hechos y tema registrado en `src/temas/index.js`. Premium: portada "El sobre se abre", cuenta regresiva, "Nuestro día",
historia con playlist, siluetas y Manual del invitado, calendario, música (solo con `assets/musica.mp3`) y animaciones (`secciones/premium.css`).
Pro suma la portada "Con tu nombre" (sobre atado con dos cintas y el moño, "Para {nombre}" escrito a mano; se desata 0,6 s y sigue la de Premium),
pases (después de la bienvenida), hospedaje, mesa, álbum con el QR en una polaroid, regalo en dinero dentro de Regalos, formulario de confirmación
y los íconos animados (`secciones/pro.css`). El panel de los novios usa el mismo evento y no se restiliza. El plano está en `composicion.js`.

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos).
- `tema.css`: variables `--t-*` bajo `[data-tema="salvia-polaroid"]`. Es el único lugar con colores en hexadecimal.
- `secciones/base.css`: estilos de las secciones, la tapa y las cajitas.
- `composicion.js`: collage de la tapa, adornos de sección, estructura por plan y tiempos de las portadas.
- `assets/`: recortes, fotos y fondos (ver `assets/README.md`).

## Colores

| Variable | Valor | Uso |
|---|---|---|
| `--t-blanco` | `#ffffff` | fondo de tarjetas y secciones |
| `--t-crema` | `#faf8f2` | fondo de la invitación; texto sobre salvia oscuro |
| `--t-salvia` | `#9aa67a` | manchas, bordes y filetes: nunca texto (2,6:1 sobre blanco) |
| `--t-salvia-oscuro` | `#657349` | cajitas verdes. La crema sobre él da 4,8:1 (el `#6f7d52` de partida daba 4,2:1: se oscureció) |
| `--t-texto-oliva` | `#3f4630` | texto sobre blanco (9,9:1) y sobre crema (9,3:1) |
| `--t-texto-claro` | crema | texto sobre salvia oscuro (4,8:1) |
| `--t-dorado` | `#c2a45a` | solo adornos y monograma; nunca texto chico (2,4:1 sobre blanco) |
| `--t-oliva-claro` `--t-oliva` `--t-oliva-oscuro` | `#c8c48a` `#9a9a4a` `#5f6420` | dress code (la crema sobre el oliva oscuro da 5,9:1) |

Sombras: `--t-sombra-objeto` (box-shadow: polaroids y tarjetas) y `--t-sombra-recorte` (drop-shadow: recortes con alpha). Giros de
polaroid: `--t-giro-a` (-4°) y `--t-giro-b` (3°). Radios: `--t-radio`, `--t-radio-boton`, `--t-radio-circulo`.

## Portadas

- **Estándar (hecha):** portada simple: "Querido invitado", sobre blanco cerrado con lacre dorado, monograma en arco dorado fino (SVG/CSS),
  acuarela y ramos en dos esquinas; "Tocá para abrir". Se funde (600 ms).
- **Premium:** "El sobre se abre": el sobre blanco se abre y la tapa sale de adentro.
- **Pro:** "Con tu nombre": sobre atado con el moño de cinta (`mono.webp`) y "Para {nombre}" en Caveat (o "Con amor" sin código).

## Planes

- **Estándar:** tapa (sobre con "Save the date", polaroid, tarjeta de nombres), bienvenida, lugar, dress code, regalos,
  confirmación (WhatsApp) y pie.
- **Premium:** suma cuenta regresiva, "Manual del invitado" (dentro de Dress code), historia con la polaroid foto-beso,
  programa, siluetas de traje y vestido, calendario, playlist, música y animaciones.
- **Pro:** suma pases, formulario, regalo en dinero, hospedaje, mesa, álbum e íconos animados.
