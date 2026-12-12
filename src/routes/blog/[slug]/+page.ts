import { error } from '@sveltejs/kit';
import { getPost, getPostSlugs } from '#lib/blog.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => getPostSlugs().map((slug) => ({ slug }));

export const load: PageLoad = async ({ params }) => {
	const post = await getPost(params.slug);
	if (!post) error(404, 'ブログ記事が見つかりません。');

	return {
		title: post.metadata.title,
		date: post.metadata.date,
		content: post.default
	};
};
