# Imágenes de "Nubes y calesita"

Van en esta carpeta, con estos nombres exactos. Referencia del diseño: `docs/referencia/nubes-calesita-referencia.jpg`.
Si falta alguna, el tema funciona igual y esa imagen simplemente no se muestra.

## Recortes con transparencia (`.webp` con alpha)

Cada objeto recortado, sin fondo, con aspecto de bordado en relieve de mostacillas y perlas. Cada uno tiene su sombra aparte,
`<nombre>-sombra.webp`: un webp con alpha de la sombra suave, para apoyarlo sobre el papel. El archivo de sombra mide el recorte
más un margen igual por cada lado (se declara en `composicion.js`). Sin ella se usa `--t-sombra-recorte` (CSS).

| Archivo | Qué es |
|---|---|
| `nube-rosa.webp` | Nube grande rosa empolvado bordada con mostacillas (esquinas de la portada y la tapa). Es la miniatura del catálogo. |
| `nube-crema.webp` | Nube grande crema y dorado (esquinas, debajo de la rosa). |
| `nube-chica.webp` | Nube chica rosa y crema (centro de la tapa y adorno de secciones). |
| `globo.webp` | Globo aerostático rosa y crema con canasto tejido (arriba a la derecha; baja en la portada Premium). También es el adorno del panel. |
| `calesita.webp` | Calesita con techo rosa y crema (abajo a la derecha; gira en la portada Pro). |
| `caballito.webp` | Caballito de la calesita, para ir delante de ella. |
| `estrella-fugaz.webp` | Estrella fugaz bordada con perlas, mirando a la izquierda (la de la derecha se espeja en CSS). |
| `perlas.webp` | Racimo de perlas sueltas (esquinas de las secciones). |
| `perla-1.webp` a `perla-8.webp` | Ocho perlas sueltas, una por archivo, para repartir por la tapa. |
| `corazon.webp` | Corazoncito rosa bordado (separador de la bienvenida). |
| `regalo.webp` | Paquete de regalo (sección Regalos). |
| `torta.webp` | Torta con velitas (Programa y Confirmación). |
| `chanchito.webp` | Chanchito alcancía (regalo en dinero, Pro). |

Sombras: `nube-rosa-sombra.webp`, `nube-crema-sombra.webp`, `nube-chica-sombra.webp`, `globo-sombra.webp`, `calesita-sombra.webp`,
`caballito-sombra.webp`, `estrella-fugaz-sombra.webp`, `perlas-sombra.webp`, `perla-1-sombra.webp` a `perla-8-sombra.webp`,
`corazon-sombra.webp`, `regalo-sombra.webp`, `torta-sombra.webp`, `chanchito-sombra.webp`.

## Fotos

| Archivo | Qué es |
|---|---|
| `foto-cumpleanera.webp` | Foto de la cumpleañera; va en "Todo sobre mí" (Premium). |

## Fondos

| Archivo | Qué es |
|---|---|
| `papel-rosado.webp` | Textura de papel rosado, repetible, de grano muy sutil. Es el fondo de la invitación (`tema.css`) y del panel. |

## Música (opcional, Premium y Pro)

`musica.mp3` (o `.m4a`, `.ogg`, `.wav`): la melodía de la "cajita musical". Sin el archivo no hay botón de música.
