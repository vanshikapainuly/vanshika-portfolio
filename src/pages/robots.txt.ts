/**
 * robots.txt.ts: generates /robots.txt at build time.
 *
 * robots.txt tells search engines they may crawl the site and where the
 * sitemap is. The sitemap line is only added once your domain is set
 * (site.url in profile.ts), because it must be a full URL.
 */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const lines = ['User-agent: *', 'Allow: /'];
  if (site) {
    lines.push(`Sitemap: ${new URL('sitemap-index.xml', site).href}`);
  }
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
