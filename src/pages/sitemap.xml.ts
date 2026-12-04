import type { APIRoute } from 'astro';

// sitemap.xml: lista de páginas para Google. Se genera sola a partir de los
// archivos .astro de src/pages (sin la 404). Al agregar una página, entra aquí.
const pages = import.meta.glob('./**/*.astro', { eager: false });

const toPath = (file: string) =>
  file
    .replace(/^\.\//, '/')
    .replace(/\.astro$/, '')
    .replace(/\/index$/, '/')
    .replace(/([^/])$/, '$1/');

export const GET: APIRoute = ({ site }) => {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = Object.keys(pages)
    .filter((f) => !/\/404\.astro$/.test(f) && !/\[/.test(f))
    .map(toPath)
    .sort((a, b) => a.length - b.length || a.localeCompare(b))
    .map((path) => {
      const loc = new URL(path, site).href;
      const priority = path === '/' ? '1.0' : '0.8';
      return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
    });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
