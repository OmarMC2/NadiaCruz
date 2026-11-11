import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
export async function GET(context) {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  return rss({
    title: 'Blog de Nadia Cruz · Escritura académica',
    description: 'Consejos para escribir, corregir y presentar tesis y artículos académicos.',
    site: context.site,
    customData: '<language>es-MX</language>',
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}/` })),
  });
}
