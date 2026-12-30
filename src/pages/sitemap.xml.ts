import { langs, projects, url } from '../data/site';

export const GET = ({ site }: { site: URL }) => {
  const paths = ['', 'projects/', 'design/', 'events/', 'project/mis-connect/', 'project/mtkb/', ...projects.map((p) => `project/${p.id}/`)];
  const urls = paths.flatMap((p) => langs.map((l) => `<url><loc>${new URL(url(l, p), site).href}</loc></url>`)).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
