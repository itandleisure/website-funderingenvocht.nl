import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { allPages } from '../data/pages';
import { plaatsen } from '../data/plaatsen';

export const GET: APIRoute = () => {
  const paths = [
    '/', '/offerte-aanvragen/', '/hoe-werkt-het/', '/voor-specialisten/', '/privacy/', '/regio/',
    ...allPages.map((p) => `/${p.slug}/`),
    ...plaatsen.map((p) => `/regio/${p.slug}/`),
  ];
  const today = new Date().toISOString().slice(0, 10);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
