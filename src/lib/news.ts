import { createPostCollection, type PostModule } from '#lib/posts.js';

export const {
	getPostSlugs,
	getPost,
	listPosts: getNews
} = createPostCollection(
	'お知らせ',
	import.meta.glob<PostModule>(['/src/posts/*.svx', '/src/posts/*.md'])
);
