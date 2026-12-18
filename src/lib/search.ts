import type { LiteClient } from 'algoliasearch/lite';

export type SearchRecord = {
	url: string;
	title: string;
	description: string;
	category?: string;
	categories?: string[];
};

const appId = import.meta.env.VITE_ALGOLIA_APP_ID?.trim();
const searchKey = import.meta.env.VITE_ALGOLIA_SEARCH_KEY?.trim();
const indexName = import.meta.env.VITE_ALGOLIA_INDEX_NAME?.trim();
export const searchAvailable = Boolean(appId && searchKey && indexName);

let client: LiteClient;

export async function searchPages(query: string): Promise<SearchRecord[]> {
	if (!client) {
		const { liteClient } = await import('algoliasearch/lite');
		client = liteClient(appId, searchKey);
	}
	const { results } = await client.searchForHits<SearchRecord>({
		requests: [
			{
				indexName,
				query,
				attributesToRetrieve: ['url', 'title', 'description', 'category', 'categories'],
				attributesToHighlight: [],
				hitsPerPage: 10
			}
		]
	});

	// Long articles can have multiple records with the same URL.
	const pages = new Map<string, SearchRecord>();
	for (const hit of results[0].hits) {
		if (!hit.url) continue;
		const url = URL.parse(hit.url, window.location.origin);
		if (!url || !['https:', 'http:'].includes(url.protocol) || pages.has(url.href)) continue;
		pages.set(url.href, { ...hit, url: url.href });
	}
	return [...pages.values()];
}
