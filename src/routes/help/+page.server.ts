import { getHelp } from '#lib/help.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => ({ posts: await getHelp() });
