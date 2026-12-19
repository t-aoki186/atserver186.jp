import { createPostCollection, type PostModule } from '#lib/posts.js';

export const {
	getPostSlugs,
	getPost,
	listPosts: getBlog
} = createPostCollection(
	'ブログ',
	import.meta.glob<PostModule>(['/src/articles/*.svx', '/src/articles/*.md'])
);
