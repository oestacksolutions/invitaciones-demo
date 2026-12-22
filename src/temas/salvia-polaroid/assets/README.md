# Imágenes de "Salvia y polaroid"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/salvia-polaroid-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Recortes con transparencia (`.webp` con alpha)

Cada objeto recortado, sin fondo. Cada uno puede tener su sombra aparte, `<nombre>-sombra.webp` (opcional): un webp con alpha de
la sombra suave, para apoyarlo en el collage. El archivo de sombra mide el recorte más un margen igual por cada lado (se
declara en `composicion.js`). Sin ella se usa `--t-sombra-recorte` (CSS).

| Archivo | Qué es |
|---|---|
| `ramo-esquina-sup.webp` | Rosas blancas con eucalipto, para la esquina superior izquierda. |
| `ramo-esquina-inf.webp` | Rosas blancas con eucalipto, para la esquina inferior derecha. |
| `ramillete.webp` | Ramillete chico de rosas blancas (al costado de la tapa y de las cajitas). |
| `ramo-pie.webp` | Ramo de rosas blancas y eucalipto, apaisado, para el pie de la confirmación. |
| `sobre-cerrado.webp` | Sobre blanco cerrado, con la solapa en V (portada Estándar). Es la miniatura del catálogo si falta `sobre-abierto`. |
| `sobre-abierto.webp` | Sobre blanco abierto con el forro interior (tapa y portada Premium). También es la miniatura del catálogo. |
| `lacre-dorado.webp` | Sello de cera dorado. |
| `mono.webp` | Moño de cinta de raso blanco marfil (va arriba de la tarjeta de Lugar y ata el sobre en la portada Pro). El monograma de la portada no es una imagen: se hace con SVG/CSS. |
| `polaroid-marco.webp` | Marco de polaroid en papel blanco, con el hueco de la foto transparente. |
| `cinta-washi.webp` | Tira de cinta washi semitransparente. |

Sombras opcionales: `ramo-esquina-sup-sombra.webp`, `ramo-esquina-inf-sombra.webp`, `ramillete-sombra.webp`,
`ramo-pie-sombra.webp`, `sobre-cerrado-sombra.webp`, `sobre-abierto-sombra.webp`, `lacre-dorado-sombra.webp`, `mono-sombra.webp`,
`polaroid-marco-sombra.webp`, `cinta-washi-sombra.webp`.

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-abrazo.webp` | Foto de la pareja abrazada; va dentro de `polaroid-marco` en la tapa. |
| `foto-beso.webp` | Foto de la pareja besándose; va dentro de `polaroid-marco` en la historia (Premium). |

## Fondos

| Archivo | Qué es |
|---|---|
| `acuarela-salvia.webp` | Mancha de acuarela salvia sobre fondo blanco (no transparente): se mezcla con `mix-blend-mode: multiply`. |
| `papel-blanco.webp` | Textura sutil de papel blanco, repetible. |

Opcional: `musica.mp3` (o `.m4a`, `.ogg`, `.wav`) para el botón de música de Premium y Pro.
