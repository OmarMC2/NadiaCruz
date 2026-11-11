import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Minutos de lectura a 220 palabras por minuto (mínimo 1). */
export function readingTime(post: Post): number {
  const words = (post.body ?? '').replace(/[#>*_`\[\]()!-]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

type Palette = { bg: string; ink: string; glyph: string };

const palettes: Record<string, Palette> = {
  'Redacción académica': { bg: '#2f7364', ink: '#f4efe4', glyph: 'Aa' },
  Corrección: { bg: '#1d2433', ink: '#f4efe4', glyph: '¶' },
  Tesis: { bg: '#e8dfcf', ink: '#1d2433', glyph: '§' },
};
const fallback: Palette = { bg: '#5f9184', ink: '#fffdf9', glyph: '“' };

/** Colores y signo de la portada según la categoría; el post puede fijar su propio signo. */
export function coverFor(post: Post): Palette {
  const p = palettes[post.data.category] ?? fallback;
  return { ...p, glyph: post.data.glyph ?? p.glyph };
}

export async function sortedPosts(getCollection: typeof import('astro:content').getCollection) {
  return (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
}

export const dateFmt = new Intl.DateTimeFormat('es-MX', { dateStyle: 'long' });
