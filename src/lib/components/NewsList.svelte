<script lang="ts">
	import { resolve } from '$app/paths';
	import type { NewsPost } from '#lib/news.js';

	let { posts }: { posts: NewsPost[] } = $props();
</script>

<ul class="divide-y divide-black/20">
	{#each posts as post (post.slug)}
		<li>
			<a
				href={resolve('/news/[slug]', { slug: post.slug })}
				class="flex flex-col gap-2 rounded-sm py-5 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 sm:flex-row sm:gap-8"
			>
				<time datetime={post.date} class="shrink-0 text-sm text-gray-700">{post.date}</time>
				<span class="min-w-0 wrap-anywhere">{post.title}</span>
			</a>
		</li>
	{:else}
		<li class="py-8 text-gray-700">現在、お知らせはありません。</li>
	{/each}
</ul>
