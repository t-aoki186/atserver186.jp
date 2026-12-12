<script lang="ts">
	import { resolve } from '$app/paths';
	import type { RouteId } from '$app/types';
	import type { PostSummary } from '#lib/posts.js';

	let {
		posts,
		postRoute,
		emptyMessage
	}: {
		posts: PostSummary[];
		postRoute: Extract<RouteId, `/${string}/[slug]`>;
		emptyMessage: string;
	} = $props();
</script>

<ul>
	{#each posts as post (post.slug)}
		{@const date = new Date(post.date)}
		<li class="mx-auto mb-4 w-full list-none">
			<a href={resolve(postRoute, { slug: post.slug })}>
				<div
					class="news-list flex border-l-2 pl-4"
					style="border-left-color: var(--main-text-color);"
				>
					<div class="news-list-date-box mr-4">
						<span class="news-list-month">{String(date.getUTCMonth() + 1).padStart(2, '0')}</span>
						<span class="news-list-slash">/</span>
						<span class="news-list-date">{String(date.getUTCDate()).padStart(2, '0')}</span>
					</div>
					<div class="truncate-parent flex-col">
						<p class="truncate-title news-list-title ml-2 font-bold">
							{post.title}
						</p>
					</div>
					<div class="news-list-icon my-auto ml-auto">
						<i class="fa-solid fa-angles-right left-auto mr-2"></i>
					</div>
				</div>
			</a>
		</li>
	{:else}
		<li class="py-8 text-gray-700">{emptyMessage}</li>
	{/each}
</ul>
