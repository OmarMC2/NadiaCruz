import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().max(60).optional(), // título para Google si el H1 es largo
    description: z.string().max(170),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    category: z.string().default('Escritura académica'),
    service: z.string().optional(), // slug del servicio relacionado, para enlazado interno
    glyph: z.string().max(3).optional(), // signo de la portada; si falta, se usa el de la categoría
    featured: z.boolean().default(false), // artículo destacado en /blog/
    draft: z.boolean().default(false),
  }),
});
export const collections = { blog };
