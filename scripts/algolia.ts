import type { Page } from './page-indexes.ts';

const maxRecordBytes = 10_000;

// Count UTF-8 bytes after JSON escaping. Prefer a word or sentence boundary when splitting.
function chunkLength(text: string, budget: number) {
	let length = 0;
	let boundary = 0;
	for (const char of text) {
		budget -= Buffer.byteLength(JSON.stringify(char)) - 2; // Exclude the surrounding quotes.
		if (budget < 0) return boundary || length;
		length += char.length;
		if (char === ' ' || char === '。') boundary = length;
	}
	return length;
}

export function algoliaRecords({ url, title, meta, content }: Page) {
	const fields = {
		url: url.href,
		title: title || url.pathname,
		description: meta.get('description') ?? '',
		categories: (meta.get('category') ?? '')
			.split(',')
			.map((value) => value.trim())
			.filter(Boolean)
	};
	const records: (typeof fields & { objectID: string; content: string })[] = [];
	do {
		const objectID = records.length ? `${url.pathname}#${records.length + 1}` : url.pathname;
		const record = { objectID, ...fields, content: '' };
		const budget = maxRecordBytes - Buffer.byteLength(JSON.stringify(record));
		const length = chunkLength(content, budget);
		if (budget < 0 || (content && !length)) {
			throw new Error(`Algolia metadata is too large for ${url.href}`);
		}
		record.content = content.slice(0, length);
		records.push(record);
		content = content.slice(length);
	} while (content);
	return records;
}
