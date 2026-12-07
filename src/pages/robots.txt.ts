import type { APIRoute } from 'astro';

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
	const origin = site?.origin ?? 'http://localhost:4321';
	return new Response(
		`User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /tina-island/\n\nSitemap: ${origin}/sitemap-index.xml\n`,
		{ headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
	);
};
