# Imágenes de "Fotos y letras"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/fotos-letras-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-1.webp` … `foto-5.webp` | Fotos de la cumpleañera, **apaisadas casi cuadradas (aprox. 1,08 : 1, por ejemplo 1080 × 1000 px)**. Las franjas de la tarjeta las recortan al centro (`object-fit: cover`), así que cualquier proporción sirve, pero conviene dejar a la nena en el centro. Las primeras (una por letra: `foto-1`, `foto-2`, `foto-3` para "uno") van en la tarjeta; las cinco forman "Mi año en fotos". `foto-1` es también la miniatura del catálogo. |

## Torta

| Archivo | Qué es |
|---|---|
| `torta.webp` | Torta ilustrada plana (tres pisos color crema, adornos bordó y coral, una velita rosa), **sobre fondo blanco puro** (sin alpha): se mezcla con la tarjeta con `mix-blend-mode: multiply`. Proporción vertical, unos 600 × 1080 px. |

## Recortes con transparencia (`.webp` con alpha)

Fotografiados o ilustrados sin fondo. Cada uno tiene su sombra aparte, `<nombre>-sombra.webp`: un webp con alpha de la sombra suave. El
archivo de sombra mide el recorte más un margen igual por cada lado (`MARGEN_SOMBRA` en `composicion.js`). Sin ella se usa
`--t-sombra-recorte` (CSS). Los tamaños reales van en `DIMENSIONES` (`composicion.js`).

| Archivo | Qué es |
|---|---|
| `sobre.webp` | Sobre rosa **abierto** (la solapa hacia atrás), visto desde arriba, grande: asoma detrás de la tarjeta, corrido abajo a la derecha. Valores de partida: 900 × 800 px. |
| `sobre-cerrado.webp` | El mismo sobre **cerrado**, de frente, con la solapa triangular: es el de las portadas Premium y Pro. 900 × 620 px. |
| `cinta.webp` | Cinta de raso rosa pálido, suelta y ondulada, que cruza el sobre abajo a la derecha. 800 × 420 px. |
| `flor.webp` | Flor de papel durazno (pétalos), recortada, que asoma arriba a la izquierda. También es el adorno del panel de los anfitriones. 420 × 520 px. |

Sombras: `sobre-sombra.webp`, `sobre-cerrado-sombra.webp`, `cinta-sombra.webp`, `flor-sombra.webp`.

## Fondo

| Archivo | Qué es |
|---|---|
| `fondo-lino.webp` | Textura de lino gris claro, **repetible (mosaico)**, la superficie sobre la que se apoya todo. Va debajo de todo (la página y la portada). |

## Música (opcional)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): música de fondo de Premium y Pro. Sin el archivo no aparece el botón.
