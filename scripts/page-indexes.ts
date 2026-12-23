import type { Adapter, Builder } from '@sveltejs/kit';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defaultTreeAdapter, parse, type DefaultTreeAdapterTypes } from 'parse5';
import { httpErrors } from '../src/lib/http-errors.ts';
import { algoliaRecords } from './algolia.ts';
import { renderSitemap } from './sitemap.ts';

const siteOrigin = 'https://atserver186.jp';
const ignoredTags = new Set(['nav', 'script', 'style', 'template', 'noscript', 'svg']);

function mainText(node: DefaultTreeAdapterTypes.Node, insideMain = false): string {
	if (defaultTreeAdapter.isTextNode(node)) return insideMain ? node.value : '';
	if (!defaultTreeAdapter.isElementNode(node) || ignoredTags.has(node.tagName)) return '';
	if (node.attrs.some(({ name }) => name === 'hidden')) return '';

	const include = insideMain || node.tagName === 'main';
	return node.childNodes.map((child) => mainText(child, include)).join(' ');
}

export function parsePage(pathname: string, html: string) {
	const url = new URL(siteOrigin);
	url.pathname = pathname;
	const root = parse(html).childNodes.find(defaultTreeAdapter.isElementNode);
	const head = root?.childNodes
		.filter(defaultTreeAdapter.isElementNode)
		.find((element) => element.tagName === 'head');
	const elements = head?.childNodes.filter(defaultTreeAdapter.isElementNode) ?? [];
	const title = elements.find((element) => element.tagName === 'title');
	const meta = new Map<string, string>();

	for (const element of elements) {
		if (element.tagName !== 'meta') continue;
		const name = element.attrs.find((attribute) => attribute.name === 'name')?.value;
		const content = element.attrs.find((attribute) => attribute.name === 'content')?.value.trim();
		if (name && content) meta.set(name.toLowerCase(), content);
	}

	return {
		url,
		title: title?.childNodes.find(defaultTreeAdapter.isTextNode)?.value.trim(),
		meta,
		content: root ? mainText(root).replace(/\s+/gu, ' ').trim() : ''
	};
}

export type Page = ReturnType<typeof parsePage>;

async function writePageIndexes(builder: Builder, directory: string) {
	const entries = [...builder.prerendered.pages].sort(([a], [b]) => a.localeCompare(b, 'en'));
	const pages: Page[] = [];
	for (const [pathname, page] of entries) {
		const html = await readFile(join(directory, page.file), 'utf8');
		pages.push(parsePage(pathname, html));
	}

	await writeFile(join(directory, 'sitemap.xml'), renderSitemap(siteOrigin, pages));
	await writeFile(join(directory, 'algolia.json'), JSON.stringify(pages.flatMap(algoliaRecords)));
}

// nginx serves these files at the original request URL, even when JS and assets are unavailable.
async function writeErrorPages(directory: string) {
	const template = await readFile('src/error.html', 'utf8');
	const errors = join(directory, 'errors');
	await mkdir(errors, { recursive: true });
	for (const [status, message] of Object.entries(httpErrors)) {
		const html = template
			.replaceAll('%sveltekit.status%', status)
			.replaceAll('%sveltekit.error.message%', message);
		await writeFile(join(errors, `${status}.html`), html);
	}
}

export function withPageIndexes(adapter: Adapter): Adapter {
	return {
		...adapter,
		async adapt(builder) {
			const directory = builder.getBuildDirectory('output/prerendered/pages');
			await writePageIndexes(builder, directory);
			await writeErrorPages(directory);
			await adapter.adapt(builder);
		}
	};
}
