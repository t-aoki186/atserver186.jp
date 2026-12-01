import { error } from '@sveltejs/kit';
import { getPost, getPostSlugs } from '#lib/news.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => getPostSlugs().map((slug) => ({ slug }));

export const load: PageLoad = async ({ params }) => {
	const post = await getPost(params.slug);
	if (!post) error(404, 'お知らせが見つかりません。');

	return {
		title: post.metadata.title,
		date: post.metadata.date,
		content: post.default
	};
};
