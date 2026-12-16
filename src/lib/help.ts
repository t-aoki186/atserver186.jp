import { createPostCollection, type PostModule } from '#lib/posts.js';

export const {
    getPostSlugs,
    getPost,
    listPosts: getHelp
} = createPostCollection(
    'ヘルプ',
    import.meta.glob<PostModule>(['/src/help/*.svx', '/src/help/*.md'])
);
