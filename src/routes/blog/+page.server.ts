import { getBlog } from '#lib/blog.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: await getBlog() });
