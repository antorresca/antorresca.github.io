import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Cada entrada vive en `fr/<slug>.md` y `en/<slug>.md` (mismo nombre de archivo
 * en los dos idiomas). El id resultante es `fr/<slug>` / `en/<slug>`.
 *
 * Regla de placeholders: si un campo opcional falta, la web muestra un
 * recuadro visible "TODO: …" en su lugar. Nunca rellenes con datos inventados.
 */

const link = z.object({
  kind: z.enum(['code', 'paper', 'video', 'demo', 'other']),
  /** Texto del enlace. Si se omite se usa la etiqueta por defecto del tipo. */
  label: z.string().optional(),
  /** URL. Si falta, se muestra un TODO visible con la etiqueta. */
  href: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** Título corto para las miniaturas de la portada. */
    shortTitle: z.string().optional(),
    /** Fecha o periodo tal como aparece en el CV ("2025", "2025 – 2026"). */
    period: z.string().optional(),
    /** Marco: congreso, curso, laboratorio… */
    context: z.string().optional(),
    status: z.enum(['done', 'ongoing']).default('done'),
    /** Los proyectos destacados salen primero y en tarjeta grande. */
    featured: z.boolean().default(false),
    /** Aparece en la selección de la portada (el resto solo en la página de proyectos). */
    home: z.boolean().default(false),
    /** Proyecto académico: tarjeta compacta sin imagen y sin página propia. */
    academic: z.boolean().default(false),
    /** Grupo en la portada (mismo orden que el CV). */
    category: z.enum(['research', 'industry', 'automation', 'design', 'software']).default('research'),
    /** Mi papel en el proyecto (se muestra en la tarjeta). */
    role: z.string().optional(),
    /** Precisión o límite (p. ej. « étude virtuelle »), en pequeño en la tarjeta. */
    note: z.string().optional(),
    /** Orden de aparición (menor = antes). */
    order: z.number().default(100),
    problem: z.string().optional(),
    approach: z.string().optional(),
    tools: z.array(z.string()).default([]),
    result: z.string().optional(),
    /**
     * Medio principal. image/gif/video: ruta en /public o URL.
     * youtube: `src` es el id del vídeo (se incrusta sin cookies).
     */
    media: z
      .object({
        type: z.enum(['image', 'gif', 'video', 'youtube']),
        src: z.string(),
        alt: z.string(),
        poster: z.string().optional(),
      })
      .optional(),
    /** Imagen de la tarjeta en la portada (si no, se usa `media`). */
    cover: z
      .object({
        src: z.string(),
        alt: z.string(),
        /** contain: foto recortada sobre blanco, se muestra entera. */
        fit: z.enum(['cover', 'contain']).default('cover'),
      })
      .optional(),
    /** Texto del TODO que se muestra mientras no haya `media`. */
    mediaTodo: z.string().optional(),
    /**
     * Secuencia de pasos (fotogramas con etiqueta y flechas) en la página del proyecto.
     */
    sequence: z
      .object({
        caption: z.string().optional(),
        steps: z.array(z.object({ src: z.string(), alt: z.string(), label: z.string() })).min(2),
      })
      .optional(),
    /**
     * Galería de la página del proyecto (esquemas, resultados, fotos…).
     * Sin `src` se muestra un hueco TODO con el `caption`.
     */
    gallery: z
      .array(
        z.object({
          type: z.enum(['image', 'gif', 'video']).default('image'),
          src: z.string().optional(),
          alt: z.string(),
          caption: z.string().optional(),
          poster: z.string().optional(),
          /** Ocupa todo el ancho de la galería (imágenes panorámicas o secuencias). */
          wide: z.boolean().default(false),
        }),
      )
      .default([]),
    links: z.array(link).default([]),
    /** Notas pendientes visibles en la tarjeta y en la página del proyecto. */
    todos: z.array(z.string()).default([]),
    /** Id de una demo interactiva (hueco reservado en la página del proyecto). */
    demo: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/publications' }),
  schema: z.object({
    title: z.string(),
    /** Lista de autores. Si falta, se muestra un TODO. */
    authors: z.array(z.string()).optional(),
    venue: z.string(),
    year: z.string().optional(),
    /** Solo el identificador, sin https://doi.org/ */
    doi: z.string().optional(),
    url: z.string().optional(),
    status: z.enum(['published', 'review', 'preparation']),
    role: z.enum(['first', 'author', 'coauthor']).default('coauthor'),
    /** Slug del proyecto relacionado (nombre del archivo, sin .md). */
    project: z.string().optional(),
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, publications };
