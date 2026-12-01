import type { Component } from 'svelte';

export interface PostMeta {
	title: string;
	date: string;
}

interface PostModule {
	metadata: PostMeta;
	default: Component;
}

export interface NewsPost extends PostMeta {
	slug: string;
}

const modules = import.meta.glob<PostModule>(['/src/posts/*.svx', '/src/posts/*.md']);
const posts = new Map<string, () => Promise<PostModule>>();

for (const [path, importer] of Object.entries(modules)) {
	const slug = path.slice('/src/posts/'.length).replace(/\.(svx|md)$/, '');
	if (posts.has(slug)) throw new Error(`お知らせのファイル名が重複しています: ${slug}`);
	posts.set(slug, importer);
}

export function getPostSlugs(): string[] {
	return [...posts.keys()];
}

export function getPost(slug: string) {
	return posts.get(slug)?.();
}

export async function getNews(): Promise<NewsPost[]> {
	const news = await Promise.all(
		[...posts].map(async ([slug, importer]) => {
			const { metadata } = await importer();
			return { slug, title: metadata.title, date: metadata.date };
		})
	);

	return news.sort(
		(a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug)
	);
}
