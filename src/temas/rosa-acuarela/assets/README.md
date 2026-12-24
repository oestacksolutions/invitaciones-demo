# Imágenes de "Rosa acuarela"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/rosa-acuarela-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Recortes con transparencia (`.webp` con alpha)

Flores y ramas en acuarela rosa, con hojas salvia, sin fondo. Cada uno tiene su sombra aparte, `<nombre>-sombra.webp`: un webp con alpha de la
sombra suave. El archivo de sombra mide el recorte más un margen igual por cada lado (`MARGEN_SOMBRA` en `composicion.js`). Sin ella se usa
`--t-sombra-recorte` (CSS). Los tamaños reales van en `DIMENSIONES` (`composicion.js`).

| Archivo | Qué es |
|---|---|
| `ramo-esquina.webp` | Ramo de flores rosas con hojas, para la esquina de abajo a la izquierda del encabezado. |
| `ramo-esquina-2.webp` | Otro ramo de esquina (galería y confirmación). |
| `ramito.webp` | Ramito chico de flores (adorno de títulos y panel). |
| `rama-fina.webp` | Rama fina vertical con hojitas (300 × 503; se usa girada como separador y en la cuenta regresiva). |
| `ramas-par.webp` | Dos ramitas enfrentadas, para los costados de un título. |
| `mono.webp` | Moño de cinta rosa, vertical (360 × 472; debajo del sello del encabezado). |

Sombras: `ramo-esquina-sombra.webp`, `ramo-esquina-2-sombra.webp`, `ramito-sombra.webp`, `rama-fina-sombra.webp`, `ramas-par-sombra.webp`, `mono-sombra.webp`.

## Polaroid y cinta

| Archivo | Qué es |
|---|---|
| `polaroid-marco.webp` | El marco de la polaroid, **600 × 720 px**, con un **hueco transparente de 528 × 528 px en (36, 36)**: la foto va detrás. Con su `polaroid-marco-sombra.webp`. |
| `cinta-washi.webp` | Cinta washi rosa semitransparente. **Sin sombra** (no lleva `-sombra`). |

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-1.webp` … `foto-5.webp` | Fotos de la cumpleañera. Tamaños: `foto-1`, `foto-4` y `foto-5` 800 × 1001; `foto-2` 700 × 700; `foto-3` 900 × 675 (horizontal). El hueco de la polaroid es cuadrado: se recortan al centro. `foto-1` y `foto-2` van en el encabezado; `foto-3`, `foto-4`, `foto-5`, `foto-1` y `foto-2` forman la galería. |

## Fondos

| Archivo | Qué es |
|---|---|
| `mancha-rosa.webp` | Mancha de acuarela rosa, **sobre fondo blanco** (se aplica con `mix-blend-mode: multiply`) para los recuadros. |
| `mancha-crema.webp` | Mancha de acuarela crema, también sobre blanco y con `multiply`. |
| `papel-crema.webp` | Textura de papel crema, repetible (mosaico). Va debajo de todo. |

## Música (opcional)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): música de fondo de Premium y Pro. Sin el archivo no aparece el botón.
