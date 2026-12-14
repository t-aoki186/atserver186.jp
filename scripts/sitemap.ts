import type { Adapter, Builder } from '@sveltejs/kit';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defaultTreeAdapter, parse } from 'parse5';

const siteOrigin = 'https://atserver186.jp';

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

function renderMetadata(html: string) {
	const root = parse(html).childNodes.find(defaultTreeAdapter.isElementNode);
	const head = root?.childNodes
		.filter(defaultTreeAdapter.isElementNode)
		.find((element) => element.tagName === 'head');
	const elements = head?.childNodes.filter(defaultTreeAdapter.isElementNode) ?? [];
	const title = elements.find((element) => element.tagName === 'title');
	const titleText = title?.childNodes.find(defaultTreeAdapter.isTextNode)?.value;
	const meta = new Map<string, string>();

	for (const element of elements) {
		if (element.tagName !== 'meta') continue;
		const name = element.attrs.find((attribute) => attribute.name === 'name')?.value;
		const content = element.attrs.find((attribute) => attribute.name === 'content')?.value;
		if (name && content?.trim()) meta.set(name.toLowerCase(), content);
	}

	return sitemapFields.flatMap(({ element, metaName }) => {
		const value = (metaName ? meta.get(metaName.toLowerCase()) : titleText)?.trim();
		return value ? [`\t\t<ats:${element}>${escapeXml(value)}</ats:${element}>`] : [];
	});
}

async function writeSitemap(builder: Builder) {
	// Write alongside the prerendered HTML so both Vite preview and the static adapter serve it.
	const pagesDirectory = builder.getBuildDirectory('output/prerendered/pages');
	const pages = [...builder.prerendered.pages].sort(([a], [b]) => a.localeCompare(b, 'en'));
	const lines = [
		'<?xml version="1.0" encoding="UTF-8"?>',
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:ats="${siteOrigin}/sitemap">`
	];

	for (const [pathname, page] of pages) {
		const html = await readFile(join(pagesDirectory, page.file), 'utf8');
		const url = new URL(siteOrigin);
		url.pathname = pathname;
		lines.push(
			'\t<url>',
			`\t\t<loc>${escapeXml(url.href)}</loc>`,
			...renderMetadata(html),
			'\t</url>'
		);
	}

	lines.push('</urlset>', '');
	await writeFile(join(pagesDirectory, 'sitemap.xml'), lines.join('\n'), 'utf8');
}

export function withSitemap(adapter: Adapter): Adapter {
	return {
		...adapter,
		async adapt(builder) {
			await writeSitemap(builder);
			await adapter.adapt(builder);
		}
	};
}
