# Imágenes de "Nuestro osito"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/nuestro-osito-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-1.webp` | Foto del cumpleañero, **cuadrada (1 : 1, por ejemplo 1000 × 1000 px)**: va dentro del **globo** (la "o"). Dejar la cara en el centro. También es la miniatura del catálogo. |
| `foto-2.webp` … `foto-5.webp` | Fotos del cumpleañero, **verticales 3 : 4 (por ejemplo 900 × 1200 px)**: van dentro de las **letras** (foto-2 en la primera letra, foto-3 en la segunda, y así). Cada letra recorta la foto al centro, así que conviene la cara y el cuerpo al medio. Las cinco forman "Mi año en globos". |

## Recortes con transparencia (`.webp` con alpha)

Ilustrados o fotografiados sin fondo. Cada uno tiene su sombra aparte, `<nombre>-sombra.webp`: un webp con alpha de la sombra suave. El
archivo de sombra mide el recorte más un margen igual por cada lado (`MARGEN_SOMBRA` en `composicion.js`). Sin ella se usa
`--t-sombra-recorte` (CSS). Los tamaños reales van en `DIMENSIONES` (`composicion.js`).

| Archivo | Qué es |
|---|---|
| `osito.webp` | Osito de acuarela **sentado, con un brazo en alto** (el que sostiene el hilo del globo), mejillas rosadas. Es el de la tarjeta (se muestra **espejado**, abajo a la derecha), el del pie y el de "Mi año en globos" (de su mano salen los hilos). 512 × 653 px. |
| `osito-asoma.webp` | El osito **asomándose** por abajo (cabeza y patitas apoyadas en el borde): portada Premium y adorno del panel. 492 × 407 px. |
| `osito-sentado.webp` | El osito sentado de frente. **No se usa por ahora** (para "Mi año en globos" se usa `osito`). 493 × 646 px. |
| `caja-base.webp` | La **base** de la caja (portada Pro), una de las dos partes de la caja cerrada. 631 × 411 px. Se arma en una caja de proporción **657:479**: `left` 1,98 %, `top` 12,73 %, `width` 96,04 %. |
| `caja-tapa.webp` | La **tapa** con el moño (la otra parte), encima de la base. 642 × 415 px. En la misma caja 657:479: `left` 1,22 %, `top` 1,67 %, `width` 97,72 %. |
| `caja.webp` | **No se usa**: la caja abierta se forma con `caja-base` sola (sin la tapa). |
| `etiqueta.webp` | Etiqueta de cartón vertical con agujerito y piolín, **en blanco** (el nombre del invitado se escribe en HTML). 379 × 964 px. |

Sombras: `osito-sombra.webp`, `osito-asoma-sombra.webp`, `osito-sentado-sombra.webp`, `caja-base-sombra.webp`, `caja-tapa-sombra.webp`, `etiqueta-sombra.webp`.

## Fondos

| Archivo | Qué es |
|---|---|
| `fondo-hojas.webp` | Hojas de palma blancas (la escena de la referencia), **vertical**, para la portada en celular. 864 × 1152 px. |
| `fondo-hojas-ancho.webp` | Las mismas hojas, **apaisado**, para pantallas anchas. 1344 × 756 px. |
| `papel-blanco.webp` | Papel blanco cálido con una textura casi imperceptible, **repetible (mosaico)**: el fondo de la invitación y del panel. |

## Música (opcional)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): música de fondo de Premium y Pro. Sin el archivo no aparece el botón (**todavía no está**: copiarlo acá y listo, no hace falta tocar código).
