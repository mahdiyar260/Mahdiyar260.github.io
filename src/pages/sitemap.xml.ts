// The list of pages for search engines, with each page's other-language twin.
import { SITE, PROJECTS } from '../data/site';

export function GET() {
  const pairs: [string, string][] = [['/', '/en/'], ...PROJECTS.map((p) => [`/projects/${p.slug}/`, `/en/projects/${p.slug}/`] as [string, string])];
  const u = (path: string) => new URL(path, SITE.url).href;
  const entry = (loc: string, fa: string, en: string, priority: string) => `  <url>
    <loc>${u(loc)}</loc>
    <xhtml:link rel="alternate" hreflang="fa" href="${u(fa)}"/>
    <xhtml:link rel="alternate" hreflang="en" href="${u(en)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${u(fa)}"/>
    <priority>${priority}</priority>
  </url>`;
  const body = pairs.flatMap(([fa, en]) => {
    const p = fa === '/' ? '1.0' : '0.7';
    return [entry(fa, fa, en, p), entry(en, fa, en, p)];
  }).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`, { headers: { 'Content-Type': 'application/xml' } });
}
