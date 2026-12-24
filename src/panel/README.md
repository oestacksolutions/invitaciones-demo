# Panel de los anfitriones: cómo lo viste un tema

El panel (`Panel.jsx` + `panel.css`) va dentro de un contenedor con `data-tema="<id del tema>"`, así que recibe las variables
de `tema.css`. Cada tema puede vestirlo definiendo variables `--panel-*` en su propio `tema.css`; las que no defina usan el valor
por defecto (el diseño neutro de siempre). El panel **no** hereda el fondo, el papel, el peso de letra ni los pseudo-elementos
de la invitación: solo cambian estas variables.

```css
[data-tema="mi-tema"] {
  --panel-fondo: var(--t-crema);
  --panel-acento: var(--t-salvia-oscuro);
  --panel-fuente-titulo: var(--t-fuente-titulo);
}
```

## Variables (valor por defecto entre paréntesis)

| Variable | Qué pinta |
|---|---|
| `--panel-fondo` (`#f4f2ee`) | Fondo de la página |
| `--panel-fondo-imagen` (`none`), `--panel-fondo-tamano` (`auto`) | Imagen de fondo opcional (`url(...)`) |
| `--panel-superficie` (`#ffffff`) | Tarjetas, tabla, listas, campos |
| `--panel-borde` (`#e6e2d8`), `--panel-borde-fuerte` (`#d9d4c7`) | Bordes de tarjetas / de botones y campos |
| `--panel-texto` (`#2b2f26`) | Texto principal |
| `--panel-texto-suave` (`#5f6358`) | Etiquetas, subtítulos (mínimo 4,5:1 sobre la superficie) |
| `--panel-acento` (`#45532f`), `--panel-acento-texto` (`#ffffff`) | Botones, pestaña activa, enlaces; y el texto sobre ellos |
| `--panel-ok`, `--panel-pendiente`, `--panel-no` | Fondo de los estados "Confirmó", "Pendiente" y "No va" |
| `--panel-ok-texto`, `--panel-pendiente-texto`, `--panel-no-texto` | Su texto (mínimo 4,5:1 sobre su fondo) |
| `--panel-aviso-fondo`, `--panel-aviso-borde`, `--panel-aviso-texto` | Cartel amarillo de "demo" |
| `--panel-tabla-encabezado` (`#faf9f6`) | Fila de títulos de la tabla |
| `--panel-encabezado-fondo` (`transparent`), `--panel-encabezado-texto`, `--panel-encabezado-texto-suave`, `--panel-encabezado-relleno` (`0`) | Bloque del nombre y los botones principales (si le das fondo, dale también relleno, p. ej. `16px`) |
| `--panel-fuente-titulo` (`"Cormorant Garamond", Georgia, serif`) | Nombre de los anfitriones (los novios, la quinceañera, los papás…) |
| `--panel-fuente-texto` (`system-ui, Arial, sans-serif`) | Resto del panel |
| `--panel-radio` (`12px`), `--panel-radio-boton` (`10px`), `--panel-radio-campo` (`8px`) | Esquinas de tarjetas / botones / campos |
| `--panel-sombra` (`none`) | Sombra de tarjetas, tabla y listas |

Las fuentes de `tema.fuentes` ya se cargan al abrir el panel.

## Adorno opcional

En `tema.js`:

```js
import adorno from './assets/ramillete.webp'
// ...
panel: { adorno, adornoPos: 'arriba-derecha' }, // 'arriba-derecha' | 'arriba-izquierda' | 'encabezado'
```

Sin `panel`, no se muestra nada. El adorno es decorativo (`aria-hidden`, sin texto): `arriba-*` va en una franja de 64 px sobre el
encabezado y `encabezado` encima del nombre (56 px). No tapa texto ni botones y se oculta en pantallas de menos de 400 px.
