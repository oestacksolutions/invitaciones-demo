# Fotos y letras

Tarjeta de cumpleaños infantil (categoría `infantil`, catálogo "Cumpleaños infantiles"), la quinta. Referencia: `docs/referencia/fotos-letras-referencia.jpg`.

**Concepto:** una tarjeta blanca minimalista, impresa, con dos columnas. A la izquierda, fotos apiladas con una letra cursiva blanca enorme
sobre cada una: juntas forman la edad en palabras (en la referencia "o-n-e"; aquí "u-n-o"). A la derecha, una torta ilustrada plana, el
nombre en cursiva rosa, "CUMPLE UNO", "Te esperamos para festejar", el día grande con una línea vertical fina y "SÁBADO / 15 de mayo / a las
15 h", la dirección y "Confirmale a Caro". La referencia está fotografiada sobre lino gris con un sobre rosa, una flor de papel y una cinta:
esa escena es la portada. Yellowtail para las letras y el nombre, Dancing Script para las frases y Lora para los textos.

**Estado:** solo la base. El tema **no está registrado** en `src/temas/index.js` y no tiene portadas ni secciones: `Portada.jsx` es un botón
simple y todas las claves de `secciones` apuntan a `secciones/Pendiente.jsx`. Se construyen en las tareas siguientes (plano en `composicion.js`).

## Estructura

- `tema.js`: contrato del tema (id, fuentes, portada, secciones, assets, paleta de dress code, textos), `eventoDemo` y `formulario.campos`.
- `tema.css`: variables `--t-*` y `--panel-*` bajo `[data-tema="fotos-letras"]`. Es el único lugar con colores en hexadecimal.
- `edad.js`: `edadEnPalabras(edad)` (1 → "uno", hasta "diez"), `letrasDeEdad(edad)` (1 → `["u", "n", "o"]`) y `fotosParaLetras(letras, galeria)`
  (una foto por letra, repitiendo desde la primera si hay más letras que fotos).
- `secciones/base.css` (y `premium.css`, `pro.css`): estilos de las secciones (por ahora vacíos).
- `composicion.js`: la grilla de la tarjeta (columna de fotos, letras, columna derecha), la escena de la portada, la barra de navegación fija,
  la estructura por plan y los tiempos de las portadas. Clases CSS con prefijo `fl-`.
- `assets/`: fotos, torta, recortes y fondo (ver `assets/README.md`).

## Colores

Contrastes calculados (WCAG) de los pares de texto:

| Variable | Valor | Uso | Contraste |
|---|---|---|---|
| `--t-blanco` | `#ffffff` | la tarjeta | — |
| `--t-fondo-pagina` | `#eceae6` | gris lino claro alrededor de la tarjeta | — |
| `--t-texto-marron` | `#8a5a5a` | texto marrón rosado (dirección, datos, textos) | 5,7:1 sobre blanco; 4,7:1 sobre el gris lino y sobre el crema |
| `--t-rosa-viejo` | `#c0566a` | el nombre, el día grande y los títulos **en tamaño grande** (≥ 24 px) | 4,4:1 sobre blanco (≥ 3:1 en grande); 3,7:1 sobre el gris lino. **No** para texto chico ni para botones con texto blanco |
| `--t-rosa-texto` | `#a8465a` | rosa más oscuro: texto chico en rosa ("Te esperamos para festejar", "SÁBADO") y relleno de botones con texto blanco | 5,7:1 sobre blanco; 4,7:1 sobre el gris lino; texto blanco sobre él: 5,7:1 |
| `--t-bordo` | `#7a2340` | acento oscuro (estados, botones, panel) | 9,8:1 sobre blanco y texto blanco sobre él; 8,1:1 sobre el crema |
| `--t-coral` | `#e7958c` | relleno decorativo (adornos de la torta) | nunca texto |
| `--t-crema` | `#f6e9b8` | relleno (el cuerpo de la torta, recuadros) y color del dress code | bordó sobre crema 8,1:1; marrón sobre crema 4,7:1 |
| `--t-sobre` | `#d9aeae` | el color del sobre rosa (decorativo) | nunca texto |
| `--t-borde-foto` | `--t-blanco` | borde de las fotos | — |
| `--t-rosa` `--t-crema` `--t-bordo` | | paleta del dress code (el rosa es el rosa viejo) | en los círculos de la paleta, texto blanco solo sobre bordó; en rosa y crema, el nombre del color va afuera |

La letra blanca sobre la foto no tiene un fondo fijo: lleva `--t-sombra-letra` (muy leve) para leerse sobre las fotos claras; es decorativa
(`aria-hidden`), y la edad en palabras ("CUMPLE UNO") va también como texto real.
Sombras: `--t-sombra-tarjeta` (la tarjeta apoyada sobre el lino), `--t-sombra-suave`, `--t-sombra-recorte` y `--t-sombra-letra`.

## Tipografías

Yellowtail (las letras grandes y el nombre), Dancing Script 500/600 (frases) y Lora 400/500/600 con números lining (textos, número del día y
mayúsculas espaciadas). Variables `--t-fuente-titulo`, `--t-fuente-nombres`, `--t-fuente-letras`, `--t-fuente-frase`, `--t-fuente-serif`,
`--t-fuente-numero` y `--t-fuente-texto`.

## Evento demo

`eventoDemo` en `tema.js` ajusta el evento de la categoría infantil (ver `src/eventos/README.md`): Isabella cumple 1 (`edad: 1`), **sábado 15 de
mayo de 2027** (el 18 de mayo de 2027 cae martes, así que no sirve para "sábado"), de 15 a 18 h en el Salón Las Camelias (un solo lugar), hora
de retiro, `anfitriones: ['Caro']` (el "Confirmale a Caro"), textos editables (`evento.nota`, `evento.dressCode`), itinerario
(`evento.programa`), galería (`evento.galeria`, con la clave de la imagen de `assets/`), talles y "Para los papás".

## Formulario

`tema.formulario.campos` declara los mismos campos infantiles que Rosa acuarela (adulto responsable, chicos y adultos con cupo repartido,
edades de los chicos, alergias o restricciones y mensaje para la cumpleañera). Ver `src/comun/README-formulario.md`.

## Portadas

- **Estándar "La mesa":** la escena de la referencia, quieta (lino, tarjeta, sobre rosa, flor y cinta) y "Tocá para abrir"; se funde (600 ms).
- **Premium "Sale del sobre":** el sobre cerrado sobre el lino; al tocar, se abre la solapa, la tarjeta sube, las fotos se destapan, las letras se
  escriben y el nombre aparece.
- **Pro "Tu nombre en el sobre":** el sobre lleva en el frente el nombre del invitado a mano ("Para vos" sin código); al tocar, se abre y sigue la de Premium.

## Secciones y barra de navegación

Las mismas claves y el mismo contenido por plan que Rosa acuarela (detalle en `composicion.js`), con "Itinerario" (programa) y "Mi año en
fotos" (historia). La barra fija de abajo (Inicio, Fiesta, Fotos, Confirmar, Contacto) oculta los ítems cuyas secciones no existen en el plan
(`itemsBarra(plan)`).

## Estándar (hecho)
- Portada "La mesa" (`Portada.jsx`/`Portada.css`): quieta, con fundido de 600 ms; la tarjeta (`Tarjeta.jsx`) es reutilizable y también es la tapa.
- Secciones: bienvenida, lugar, dresscode, regalos, confirmación + pie. Las demás (`Marcadores.jsx`) solo tienen título.
- Voz en primera persona (bienvenida y regalos). "Ver ubicación" y los botones rellenos usan `--t-rosa-texto` (rosa viejo con blanco da 4,39:1).
- La barra de navegación (`BARRA_NAV`) todavía no se construyó.

## Premium (hecho)
- Portada "Sale del sobre" (`Portada.jsx` + `Portada.css`, medidas en `composicion.js`: `SOBRE_PREMIUM`, `APERTURA_PREMIUM`): el sobre son dos capas de `sobre.webp` (fondo y frente recortado con `clip-path`) y la tarjeta va en el medio. Todo CSS (transform, opacity, clip-path); con `prefers-reduced-motion` se ve la portada simple de Estándar. Pro la hereda.
- Secciones: `CuentaRegresiva.jsx`, `Programa.jsx`, `Historia.jsx` (+ `Visor.jsx`, `<dialog>` montado en la raíz del tema). Íconos en `secciones/Iconos.jsx`; estilos en `secciones/premium.css`.
- En las existentes: "Agendar" (Lugar), íconos en ¿Cómo venir?, playlist (Regalos), y animaciones con `useAparecer` (`secciones/Seccion.jsx`).
- Música: `Musica.jsx` y `Extras.jsx`, solo si existe `assets/musica.*` (hoy no hay).
- `--t-sombra-letra`: sombra gris muy difusa (como la referencia). Las letras sobre las fotos son decorativas (aria-hidden): la edad está escrita en "CUMPLE ...".

## Pro (hecho)
- Portada "Tu nombre en el sobre" (`Portada.jsx` + `Portada.css`, `APERTURA_PRO` en `composicion.js`): el sobre cerrado con "Para" y el nombre del invitado (`?i=CODIGO`; sin código, "Para vos") que se escribe al cargar; al tocar se da vuelta (rotateY con perspective: sale el frente cerrado, entra el sobre abierto con la tarjeta) y sigue la secuencia de Premium con sus tiempos corridos 800 ms (`--fl-d`). Con `prefers-reduced-motion`: sobre cerrado con el nombre fijo y fundido de 600 ms.
- Tapa y bienvenida: "Invitación para {nombre}", "¡Hola, {nombre}!" y los pases (`Bienvenida.jsx`). Confirmación con formulario (`FormularioRsvp.jsx`, campos de `formulario.campos`), alcancía (`RegaloDinero.jsx`, dentro de Regalos), `Hospedaje.jsx` ("Para los papás"), `Mesa.jsx`, `Album.jsx` (QR en mini tarjeta). Íconos nuevos en `secciones/Iconos.jsx`; estilos en `secciones/pro.css`.
- La dirección del sobre usa `--t-bordo-oscuro` (≥ 4,5:1 sobre el sobre rosa); el QR, `--t-qr-tinta` / `--t-qr-fondo`.
