# antorresca.github.io

Portfolio personnel d'Andres Torres-Cajamarca — élève-ingénieur à IMT Atlantique, robotique & automatisation.

- Francés (idioma principal): `https://antorresca.github.io/`
- Inglés: `https://antorresca.github.io/en/`
- Español: `https://antorresca.github.io/es/`

Sitio estático con [Astro](https://astro.build), CSS propio y solo dos dependencias (`astro` y `@astrojs/sitemap`).

## Desarrollo local

Requiere Node.js ≥ 22.23 (probado con Node 24).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # genera ./dist
npm run preview   # sirve ./dist
```

## Estructura

```
public/
  projects/               ← imágenes, GIF y vídeos de los proyectos
  favicon.svg, robots.txt
src/
  content.config.ts       ← esquema de las colecciones (proyectos y publicaciones)
  content/
    projects/fr/*.md      ← un archivo por proyecto (francés)
    projects/en/*.md      ← mismo nombre de archivo, en inglés
    projects/es/*.md      ← mismo nombre de archivo, en español
    publications/fr/*.md
    publications/en/*.md
  data/cv.ts              ← perfil, experiencia, formación, certificaciones, competencias
  i18n/ui.ts              ← textos de la interfaz (fr/en) y rutas
  components/             ← piezas de la página (tarjetas, publicaciones, etc.)
  components/demos/       ← hueco para demos interactivas
  layouts/Base.astro      ← <head> (SEO, Open Graph, hreflang), cabecera y pie
  pages/                  ← rutas: /, /en/, /projets/<slug>/, /en/projects/<slug>/
  styles/global.css       ← todos los estilos
```

## Añadir un proyecto

1. Crea `src/content/projects/fr/<slug>.md`, `src/content/projects/en/<slug>.md`
   y `src/content/projects/es/<slug>.md`, con el **mismo nombre de archivo** (`<slug>` será la URL: `/projets/<slug>/`, `/en/projects/<slug>/` y `/es/proyectos/<slug>/`).
2. Rellena el frontmatter:

   ```md
   ---
   title: Bras robotique 6 axes
   period: "2026"
   context: IMT Atlantique — projet de semestre
   featured: false          # true = sale arriba en tarjeta grande
   order: 6                 # orden de aparición (menor = antes)
   status: done             # o "ongoing"
   problem: …
   approach: …
   tools: [ROS 2, Python]
   result: …
   media:                   # opcional; archivo dentro de public/
     type: video            # image | gif | video
     src: /projects/bras.mp4
     alt: Le bras saisit une pièce sur le convoyeur
     poster: /projects/bras.jpg
   mediaTodo: vidéo du bras # texto del TODO mientras no haya media
   links:
     - kind: code           # code | paper | video | demo | other
       href: https://github.com/antorresca/…
     - kind: paper
       label: lien de l'article   # sin href → se muestra como TODO
   todos: []                # notas pendientes visibles
   ---

   Texto libre en Markdown: aparece en la página del proyecto
   (sección « Description détaillée »).
   ```

3. Guarda: la tarjeta aparece en la portada y la página del proyecto se genera sola.
   No hace falta tocar componentes.

Campos que falten (`problem`, `approach`, `tools`, `result`, `period`, `media`, enlaces sin `href`)
se muestran en la web como recuadros **TODO** amarillos, para que nada se publique inventado.
Para ocultar un proyecto sin borrarlo: `draft: true`.

## Añadir una publicación

Crea `src/content/publications/fr/<slug>.md`, `.../en/<slug>.md` y `.../es/<slug>.md`:

```md
---
title: Título del artículo
authors: [A. Torres-Cajamarca, …]   # si falta → TODO visible
venue: Nombre de la revista o congreso
year: "2026"
doi: 10.xxxx/yyyy                   # solo el identificador; se enlaza a https://doi.org/
url: https://…                      # alternativa si no hay DOI
status: published                   # published | review | preparation
role: coauthor                      # author | coauthor
project: hexapod-ros2               # opcional: slug del proyecto relacionado
order: 4
---
```

El estado se traduce automáticamente: publié / en relecture / en préparation (published / under review / in preparation).

## Experiencia, formación y competencias

Se editan en `src/data/cv.ts` (bloques `fr`, `en` y `es`). Los textos de la interfaz están en `src/i18n/ui.ts`.

## Demo interactiva (pendiente)

El proyecto `coupled-oscillators` tiene `demo: coupled-oscillators` en su frontmatter, lo que reserva un
hueco en su página (`/projets/coupled-oscillators/` y `/en/projects/coupled-oscillators/`).
Para implementarla: crea `src/components/demos/CoupledOscillators.astro` y renderízalo desde
`src/components/demos/DemoSlot.astro` cuando `id === 'coupled-oscillators'`.

## Placeholders

Todo lo pendiente aparece en la web como `TODO: …`. Para listarlos:

```sh
npm run build && grep -roh 'data-todo="[^"]*"' dist | sort | uniq -c
```

## Despliegue en GitHub Pages

El workflow `.github/workflows/deploy.yml` construye y publica el sitio en cada push a `main`
(o manualmente desde la pestaña *Actions*).

Configuración única en GitHub: **Settings → Pages → Build and deployment → Source: “GitHub Actions”**.
No hace falta rama `gh-pages` ni archivo `.nojekyll`.

## Privacidad

El número de teléfono no se publica en ninguna parte del sitio; el contacto es por correo y LinkedIn.
El sitio no ofrece el CV en PDF para descargar.
