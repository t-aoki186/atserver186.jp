import assert from 'node:assert/strict';
import test from 'node:test';
import { algoliaRecords } from './algolia.ts';
import { parsePage } from './page-indexes.ts';
import { renderSitemap } from './sitemap.ts';

test('extracts page metadata and main text without navigation or scripts', () => {
	const page = parsePage(
		'/blog/test',
		`
		<title> 検索 &amp; テスト </title>
		<meta name="Description" content=" 説明 ">
		<meta name="category" content="blog, article, ">
		<header>サイト名</header>
		<main>
			<article><h1>見出し</h1><p>本文 &amp; 例</p></article>
			<nav>メニュー</nav><div hidden>非表示</div>
			<script>ignored()</script><style>p { color: red }</style>
		</main>
		<footer>リンク</footer>
	`
	);
	assert.deepEqual(algoliaRecords(page), [
		{
			objectID: '/blog/test',
			url: 'https://atserver186.jp/blog/test',
			title: '検索 & テスト',
			description: '説明',
			categories: ['blog', 'article'],
			content: '見出し 本文 & 例'
		}
	]);
	assert.match(renderSitemap(page.url.origin, [page]), /<ats:title>検索 &amp; テスト<\/ats:title>/);
});

test('keeps a page with missing metadata and no main element', () => {
	const [record] = algoliaRecords(parsePage('/', '<footer>リンク</footer>'));
	assert.equal(record.objectID, '/');
	assert.equal(record.title, '/');
	assert.deepEqual(record.categories, []);
	assert.equal(record.content, '');
});

test('splits long content without losing characters or exceeding the JSON byte limit', () => {
	const content = '日本語🌐"\\'.repeat(2000);
	const page = parsePage('/long', `<main>${content}</main>`);
	const records = algoliaRecords(page);
	assert.ok(records.length > 1);
	assert.equal(records.map((record) => record.content).join(''), content);
	for (const [index, record] of records.entries()) {
		assert.equal(record.objectID, index ? `/long#${index + 1}` : '/long');
		assert.equal(record.url, page.url.href);
		assert.ok(Buffer.byteLength(JSON.stringify(record)) <= 10_000);
		assert.ok(record.content.isWellFormed());
	}
});
