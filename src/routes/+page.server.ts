import { getNews } from '#lib/news.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: (await getNews()).slice(0, 5) });
