import type { Page } from './page-indexes.ts';

type SitemapField = { element: string; metaName?: string };

const sitemapFields: readonly SitemapField[] = [
	{ element: 'title' },
	{ element: 'description', metaName: 'description' }
];

function escapeXml(value: string) {
	return value
		.replaceAll('&', '&amp;')
		.replaceAll('<', '&lt;')
		.replaceAll('>', '&gt;')
		.replaceAll('"', '&quot;')
		.replaceAll("'", '&apos;');
}

function renderMetadata({ title, meta }: Page) {
	return sitemapFields.flatMap(({ element, metaName }) => {
		const value = metaName ? meta.get(metaName.toLowerCase()) : title;
		return value ? [`\t\t<ats:${element}>${escapeXml(value)}</ats:${element}>`] : [];
	});
}

export function renderSitemap(siteOrigin: string, pages: Page[]) {
	const lines = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:ats="${siteOrigin}/sitemap">`
	];

	for (const page of pages) {
		lines.push(
			'\t<url>',
			`\t\t<loc>${escapeXml(page.url.href)}</loc>`,
			...renderMetadata(page),
			'\t</url>'
		);
	}

	lines.push('</urlset>', '');
	return lines.join('\n');
}
