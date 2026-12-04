# AGENTS.md

Contexto de trabajo para agentes que retomen este repositorio. Las instrucciones
explícitas del usuario y del sistema tienen prioridad sobre este archivo.

## 1. Qué es este proyecto

Portafolio personal de **Cristian Manuel de León Monzón**, desarrollador Python
y Backend. Es una aplicación frontend sin backend propio:

- React 19 + Vite 8, JavaScript/JSX y CSS plano.
- Dos versiones del sitio: inglés en `/` y español en `/es/`.
- Diseño editorial en tonos slate, bone e ink, con tipografía monoespaciada.
- Los proyectos se obtienen en tiempo real de la API pública de GitHub.
- No hay tests automatizados ni integración/despliegue configurados.

La versión inglesa y la española deben compartir el mismo diseño, estructura,
contenido derivado del CV y comportamiento. No crear una versión paralela con
estilos distintos.

## 2. Comandos

Se usa **Bun** y el lockfile es `bun.lock`.

```bash
bun install
bun run dev      # servidor de desarrollo
bun run lint     # ESLint
bun run build    # build de producción en dist/
bun run preview  # previsualizar dist/
```

Antes de terminar un cambio, ejecutar como mínimo:

```bash
bun run lint
bun run build
```

`dist/` está ignorado por Git y es salida generada. No editar archivos dentro de
`dist/`; editar siempre las fuentes.

## 3. Mapa del proyecto

| Archivo | Responsabilidad |
| --- | --- |
| `src/main.jsx` | Detecta el idioma según la ruta (`/es...`), ajusta `document.documentElement.lang` y monta `App`. |
| `src/App.jsx` | Hero, retrato, tarjeta 3D, cambio de idioma, secciones, scroll hint, tipos de letra animados, datos sociales y CV. |
| `src/content.js` | Copia completa en inglés y español: rol, resumen, experiencia, educación, skills, idiomas, textos de la tarjeta y scroll hint. |
| `src/Projects.jsx` | Fetch a GitHub, categorías, orden, metadatos localizados, proyectos especiales y tarjetas. |
| `src/App.css` | Estilos de la página, hero, tarjeta, proyectos, responsive, animaciones y accesibilidad visual. |
| `src/index.css` | Fuente local, variables de color, reset y estilos globales. |
| `src/SectionHeader.jsx` | Encabezado reutilizable de sección con reglas laterales. |
| `src/TechMarquee.jsx` | Marquesina de tecnologías con iconos SVG inline. |
| `src/techIcons.js` | Definición local de tecnologías e iconos SVG (Simple Icons / Devicon). |
| `assets/` | Retrato original (`image.png`), CV PDF y fuente local. |
| `public/` | Favicons y retrato optimizado (`portrait.webp`, `portrait.jpg`) servidos desde la raíz. |
| `index.html` | Entrada HTML inglesa, metadatos y favicons. |
| `es/index.html` | Entrada HTML española, metadatos y favicons. |
| `vite.config.js` | Build multipágina: `index.html` y `es/index.html`. |

## 4. Rutas e internacionalización

- `/` renderiza inglés.
- `/es/` renderiza español.
- `main.jsx` usa `window.location.pathname.startsWith('/es')`.
- Ambas entradas HTML cargan el mismo `src/main.jsx`; Vite genera dos páginas por
  la configuración multipágina de `vite.config.js`.
- Si se añade una ruta nueva, revisar a la vez la detección de idioma, las
  entradas de Vite y los enlaces absolutos.
- Actualizar siempre **las dos** entradas HTML cuando cambien título,
  descripción o favicons.
- El enlace de idioma está arriba a la derecha, es solo texto, y debe desplazarse
  con la página. No convertirlo en `position: fixed`.
  - Inglés → muestra `Español` y enlaza a `/es/`.
  - Español → muestra `English` y enlaza a `/`.

### Copia que no debe perderse

- Título de ambas páginas: **Cristian Manuel de León Monzón**.
- Inglés: rol **Python and Backend Developer**.
- Español: rol **Desarrollador Python y Backend**.
- Experiencia Cinema Library en español:
  **Desarrollé y actualmente mantengo CinemaBot.**
- Educación:
  - Inglés: **University of Matanzas**.
  - Español: **Universidad de Matanzas**.
- Idiomas:
  - Español: **Nativo**.
  - Inglés: **Fluido**.
- Scroll hint:
  - Inglés arriba: **Scroll up**.
  - Inglés abajo: **Scroll down**.
  - Español, tanto arriba como abajo: **Desplázate**.

## 5. Sistema visual y reglas de diseño

Variables principales en `src/index.css`:

- `--slate-700: #5c6374`
- `--slate-500: #798298` (fondo del body)
- `--slate-300: #8f8e92`
- `--bone: #f2eee4`
- `--ink: #2b303a`

La tipografía es la fuente local **Caskaydia Cove Nerd Font**. No introducir
dependencias de UI, fuentes remotas ni librerías de iconos sin necesidad; los
iconos actuales son SVG inline locales.

Reglas establecidas:

- Solo el hero usa tarjeta color bone. Las tarjetas de proyectos son oscuras o
  transparentes, nunca bloques bone.
- Mantener la estética editorial: reglas finas, mucho aire, tipografía
  monoespaciada, acentos slate/bone/ink.
- El retrato va dentro de la tarjeta bone y tiene una insignia circular de Python
  superpuesta en la esquina inferior derecha.
- El retrato se sirve desde `public/portrait.webp` (640×640, ~38 KB) con
  `public/portrait.jpg` como fallback, no desde `assets/image.png`. Ambos HTML
  hacen `preload` del WebP con `%BASE_URL%`. Mantener esa precarga y las
  dimensiones explícitas para evitar demoras y saltos de layout.
- La insignia usa SVG inline oficial de Python, fondo `--ink`, borde `--bone` y
  `pointer-events: none`. Es decorativa (`aria-hidden`).
- En desktop (`min-width: 621px`) la insignia está en `right: 5%` y
  `bottom: 8%`; en móvil usa el inset base. Se oculta junto con el retrato
  durante el giro de la tarjeta.
- El retrato y la insignia comparten el contenedor `.portrait-wrap`; ese
  contenedor se oculta al girar la tarjeta para que no se vean girar.
- El nombre y el rol usan efecto typewriter. Respetar `prefers-reduced-motion`:
  el texto debe aparecer completo y sin animación.
- No hacer que las skills dupliquen la marquesina de tecnologías. Skills es una
  lista textual agrupada; la marquesina es la representación visual de iconos.
- No añadir etiquetas **LIVE** a los proyectos.
- Los botones sociales y la descarga del CV deben seguir funcionando en ambos
  idiomas.

## 6. Tarjeta 3D (hero)

- La tarjeta gira 3D sobre `rotateY(180deg)` en `.card-inner`.
- `.content-card` debe seguir siendo transparente; la sombra y el fondo bone
  viven en `.card-face`.
- El botón de giro está fuera de `.card-inner`, dentro de `.content-card`, para
  que no rote con la tarjeta.
- El botón es solo texto:
  - Inglés: **More Info** / **Flip Back!**
  - Español: **Más info** / **Volver**
- La cara oculta debe tener `aria-hidden` e `inert`; no eliminar esa protección.
- El retrato y la insignia se ocultan durante el giro; no deben aparecer
  girando ni dejar un contenedor blanco.
- Hay más espacio inferior en la tarjeta en móvil; conservar ese ajuste.

## 7. Scroll hint

- Es exclusivo de desktop: `min-width: 1024px`.
- Está fijo abajo a la derecha y no debe capturar clics.
- Inglés: `Scroll down` inicialmente y `Scroll up` al llegar al final.
- Español: `Desplázate` siempre, tanto arriba como abajo.
- La flecha apunta hacia abajo en el estado inicial y hacia arriba al final.
- En el estado `scroll-hint--up`, la flecha se coloca antes del texto con
  `order: -1`.
- `useIsAtBottom` usa un umbral de 4 px y escucha scroll de `window` y
  `document`, además de `resize`.

## 8. Proyectos

La lógica está en `src/Projects.jsx`.

### Fuente de datos

- Usuario: `Tnoob-dev`.
- Endpoint: `https://api.github.com/users/Tnoob-dev/repos?per_page=100&sort=updated`.
- La función `fetchAllRepos` pagina hasta recibir menos de 100 repos.
- Sin token, el límite de GitHub es de 60 peticiones por hora. Si la API falla,
  la UI muestra un estado de error con enlace al perfil.
- Los repositorios públicos se incluyen automáticamente salvo los de
  `DISCARDED_REPOS`.
- Repos descartados actualmente: `niri-dotfiles`, `Tnoob-dev`, `IMDB-scrapper`,
  `taker-userbot`, `BeautySecret-Catalogue`, `GamesAndCinema_bot`,
  `Rick-And-Morty-App`, `Steam-Linux-Bot`, `Debian_VPS_Google_Shell`,
  `register`.
- La lista se compara sin distinguir mayúsculas/minúsculas y el fetch usa
  `cache: 'no-store'` para que un cambio en la lista no quede oculto por la
  caché del navegador.
- `Satellite-Work` se inyecta siempre con etiqueta **Collab** si la API no lo
  devuelve; si la API lo devuelve, se usa el repo real.
- Si el repo `portfolio` no aparece en la API, se inyecta una tarjeta
  placeholder con enlace a `https://github.com/Tnoob-dev/portfolio`. El
  repositorio ha estado devolviendo 404 público, así que el placeholder es
  intencional.

### Categorías y orden

Categorías: `Other`, `Backend`, `Frontend`, `CLI`, `Data Science`. El orden de
las categorías es el de `CATEGORY_ORDER`.

`PROJECT_CATEGORIES` usa el nombre exacto del repo y distingue mayúsculas. Los
repos no listados caen en `Other`. `PROJECT_ORDER` usa nombres en minúsculas y
controla el orden dentro de cada categoría. **CinemaBot (`CL_bot`) debe seguir
siendo el primero.**

Al añadir o renombrar un proyecto conocido, actualizar según corresponda:

1. `PROJECT_CATEGORIES` (nombre exacto).
2. `PROJECT_ORDER` (nombre en minúsculas).
3. `PROJECT_INFO` (título y descripción en inglés).
4. `PROJECT_INFO_ES` (descripción en español).
5. `DISCARDED_REPOS` solo si debe ocultarse.

Los proyectos nuevos que no estén en los mapas aparecen igualmente en `Other`,
al final de su categoría, ordenados por actividad. No es obligatorio
personalizar cada repo nuevo.

### Tarjetas y colores

- El título enlaza al repositorio; no hay etiqueta LIVE.
- Los colores de hover por lenguaje son un requisito visual:
  - Python: azul `#3776ab`.
  - JavaScript: amarillo `#f7df1e`.
  - Jupyter Notebook: naranja `#f37626`.
  - CSS: púrpura `#a855f7`.
- Cada uno tiene su glow neón definido en `LANGUAGE_THEMES`. Los lenguajes no
  listados usan el tema bone por defecto.
- La nota de la sección enlaza a
  `https://github.com/Tnoob-dev?tab=repositories` con el texto
  **Repositories From Tnoob-dev** / **Repositorios de Tnoob-dev**.

## 9. Accesibilidad y movimiento

- Mantener `inert` y `aria-hidden` en la cara no visible de la tarjeta.
- El typewriter incluye el texto completo en `.sr-only`; no romperlo.
- Los iconos decorativos llevan `aria-hidden` y `focusable="false"`.
- Conservar `:focus-visible` tanto global como dentro de la tarjeta.
- Respetar `prefers-reduced-motion`: desactivar typewriter, marquesina,
  animaciones de entrada y transiciones no esenciales.
- La marquesina duplicada debe seguir siendo `aria-hidden` para no duplicar
  contenido para lectores de pantalla.

## 10. Gotchas conocidos

- **Vite puede servir módulos transformados obsoletos** después de varias
  ediciones. Si un cambio no aparece, tocar `vite.config.js` o reiniciar el
  servidor; para estilos/HTML también puede hacer falta recargar.
- **Los favicons se cachean mucho.** La solución actual usa nombres nuevos:
  `public/python-favicon.svg` y `public/python-favicon.ico`. Ambos HTML apuntan
  ahí. `public/favicon.svg` y `public/favicon.ico` quedan como compatibilidad.
  Si se cambia el icono, usar un nombre nuevo o un query de versión en lugar de
  sobrescribir el mismo URL.
- **Rutas absolutas:** los enlaces a `/es/`, favicons y assets públicos asumen
  que el sitio se sirve en la raíz del dominio. Si se despliega en un subpath
  (por ejemplo GitHub Pages en `/portfolio/`), hay que configurar `base` en
  Vite y revisar los enlaces absolutos.
- **GitHub API:** sin token hay rate limit y la sección puede quedar en error.
  No hay caché persistente ni backend que lo evite.
- **`copy` en `useGitHubProjects`:** los objetos de copia son constantes de
  módulo; no crear objetos nuevos dentro del render si se toca ese efecto.
- **Nombres de proyecto:** `CL_bot` es el repo, pero el título mostrado debe ser
  **CinemaBot**.
- **Assets:** el CV se importa desde `assets/`; el retrato se sirve desde
  `public/` para poder precargarlo desde el HTML. El PDF tiene caracteres
  Unicode en el nombre; no renombrar sin actualizar la importación y el atributo
  `download`.
- **Retrato:** si se cambia la foto, regenerar `public/portrait.webp` y
  `public/portrait.jpg` a 640×640 (el original es `assets/image.png`), manteniendo
  el `preload` de ambos HTML y el fallback de `<picture>`.
- No hay CI ni despliegue automático configurados. Revisar `git status` antes
  de asumir el estado del working tree.

## 11. Checklist de verificación

Después de un cambio relevante:

1. `bun run lint`
2. `bun run build`
3. Abrir `/` y `/es/` en desarrollo.
4. Revisar hero, retrato, insignia Python, botones sociales y descarga del CV.
5. Probar el giro de la tarjeta en ambos idiomas; comprobar que la cara oculta
   no recibe foco y que el retrato/insignia desaparecen durante el giro.
6. Revisar el scroll hint en desktop (`>= 1024px`) y el layout de una columna en
   móvil (`<= 620px`).
7. Revisar proyectos: carga, grupos, CinemaBot primero, colores de lenguaje,
   colaboración, placeholder de Portfolio y enlace al perfil.
8. Revisar título y favicon; si el navegador conserva el anterior, hacer recarga
   forzada o abrir una pestaña nueva.
9. Revisar `git diff` para no incluir `dist/` ni cambios accidentales.

## 12. Enlaces y datos de contacto

- GitHub: `https://github.com/Tnoob-dev`
- Repositorios: `https://github.com/Tnoob-dev?tab=repositories`
- LinkedIn: `https://www.linkedin.com/in/cristian-manuel-de-león-monzón-003356288`
- Telegram: `https://t.me/TitiLM10`
- Cinema Library: `https://t.me/CL_LibraryBK`
- Email: `mailto:cristiandeleonmonzon@gmail.com`
- Teléfono: `tel:+5355206611`
- Ubicación mostrada: **Matanzas, Cuba**
