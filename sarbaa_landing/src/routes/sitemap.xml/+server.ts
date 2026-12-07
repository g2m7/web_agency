import { auditMarkets } from '$lib/server/audit-markets';

export const prerender = true;

export function GET({ url }: { url: URL }) {
	const origin = import.meta.env.VITE_SITE_URL
		? new URL(import.meta.env.VITE_SITE_URL).origin
		: url.origin;
	const paths = ['/', ...auditMarkets.map(({ niche, city }) => `/audit/${niche}/${city}`)];
	const entries = paths.map((path) => `<url><loc>${origin}${path}</loc></url>`).join('\n');
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>`,
		{
			headers: { 'Content-Type': 'application/xml; charset=utf-8' }
		}
	);
}
