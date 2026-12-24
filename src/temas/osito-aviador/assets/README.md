# Imágenes de "Osito aviador"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/osito-aviador-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Recortes con transparencia (`.webp` con alpha)

Cada objeto recortado, sin fondo, en acuarela suave (celeste, lavanda, beige y detalles dorados). Cada uno tiene su sombra aparte,
`<nombre>-sombra.webp`: un webp con alpha de la sombra suave, para apoyarlo sobre el fondo. El archivo de sombra mide el recorte más
un margen igual por cada lado (`MARGEN_SOMBRA` en `composicion.js`). Sin ella se usa `--t-sombra-recorte` (CSS). Los tamaños reales
van en `DIMENSIONES` (`composicion.js`).

| Archivo | Qué es |
|---|---|
| `osito-avion.webp` | El osito aviador en su avioncito (gorro de piloto, bufanda). Va delante, abajo a la derecha de la tapa. Es la miniatura del catálogo. |
| `osito-globo.webp` | El osito en un globo aerostático celeste (portada Pro, cuenta regresiva y panel). |
| `osito-arcoiris.webp` | El osito sentado sobre un arcoíris con un corazón (pie de la invitación). |
| `nube-1.webp`, `nube-2.webp`, `nube-3.webp` | Nubes de acuarela de distinto tamaño (esquinas de la tapa, adorno de secciones y nubes de los logros). |
| `regalo.webp` | Paquete de regalo (sección Regalos). |
| `torta.webp` | Torta con velitas (Programa y Confirmación). |
| `alcancia.webp` | Alcancía (regalo en dinero, Pro). |

Sombras: `osito-avion-sombra.webp`, `osito-globo-sombra.webp`, `osito-arcoiris-sombra.webp`, `nube-1-sombra.webp`, `nube-2-sombra.webp`,
`nube-3-sombra.webp`, `regalo-sombra.webp`, `torta-sombra.webp`, `alcancia-sombra.webp`.

## Estrellas sueltas

Una por archivo, doradas, cada una con su sombra. Cuántas son: `CANTIDAD` en `composicion.js` (12, de la más grande a la más chica).

| Archivo | Qué es |
|---|---|
| `estrella-1.webp` … `estrella-12.webp` | Estrellitas doradas (con `estrella-1-sombra.webp` … ). |

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-1.webp` | Foto principal del cumpleañero, en retrato (proporción 4:5): va en la tapa con marco beige fino. |
| `foto-2.webp` | Segunda foto: va al final, sobre la confirmación. |
| `foto-logros.webp` | Opcional: foto para "Mis logros del año". |

## Fondos

| Archivo | Qué es |
|---|---|
| `acuarela-cielo.webp` | Mancha de acuarela celeste, **sobre fondo blanco** (se aplica con `mix-blend-mode: multiply`) para los cielos detrás de los títulos. |
| `papel-lavanda.webp` | Textura de papel lavanda, repetible (mosaico). Va debajo de todo. |

## Música (opcional)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): música de fondo de Premium y Pro. Sin el archivo no aparece el botón.
