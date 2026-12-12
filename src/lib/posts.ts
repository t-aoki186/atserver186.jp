import type { Component } from 'svelte';

interface PostMeta {
	title: string;
	date: string;
}

export interface PostModule {
	metadata: PostMeta;
	default: Component;
}

export interface PostSummary extends PostMeta {
	slug: string;
}

export function createPostCollection(
	label: string,
	modules: Record<string, () => Promise<PostModule>>
) {
	const posts = new Map<string, () => Promise<PostModule>>();

	for (const [path, importer] of Object.entries(modules)) {
		const slug = path.slice(path.lastIndexOf('/') + 1).replace(/\.(svx|md)$/, '');
		if (posts.has(slug)) throw new Error(`${label}のファイル名が重複しています: ${slug}`);
		posts.set(slug, importer);
	}

	return {
		getPostSlugs: () => [...posts.keys()],
		getPost: (slug: string) => posts.get(slug)?.(),
		async listPosts(): Promise<PostSummary[]> {
			const summaries = await Promise.all(
				[...posts].map(async ([slug, importer]) => {
					const { metadata } = await importer();
					return { slug, title: metadata.title, date: metadata.date };
				})
			);

			return summaries.sort(
				(a, b) => Date.parse(b.date) - Date.parse(a.date) || a.slug.localeCompare(b.slug)
			);
		}
	};
}
