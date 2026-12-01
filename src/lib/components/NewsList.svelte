<script lang="ts">
	import { resolve } from '$app/paths';
	import type { NewsPost } from '#lib/news.js';

	let { posts }: { posts: NewsPost[] } = $props();
</script>

<ul class="divide-y divide-black/20">
	<div class="mb-4 flex">
		<a
			href="https://legacy.atserver186.jp/public/atserver186.jp/news/"
			target="_blank"
			class="text-lg"
			><i class="fa-solid fa-folder text-bace mr-1"></i><span class="underline"
				>過去のお知らせはアーカイブされました。</span
			></a
		>
	</div>
	{#each posts as post (post.slug)}
		<ul>
			<li class="mx-auto mb-4 w-full list-none">
				<a href="/news/{post.slug}">
					<div
						class="news-list flex border-l-2 pl-4"
						style="border-left-color: var(--main-text-color);"
					>
						<div class="news-list-date-box mr-4">
							<span class="news-list-month"
								>{String(new Date(post.date).getMonth() + 1).padStart(2, '0')}</span
							>
							<span class="news-list-slash">/</span>
							<span class="news-list-date"
								>{String(new Date(post.date).getDate()).padStart(2, '0')}</span
							>
						</div>
						<div class="truncate-parent flex-col">
							<p class="truncate-title news-list-title ml-2 font-bold">
								{post.title}
							</p>
							<!--<p class="truncate-heading news-list-heading mb-2">{post.title}</p>-->
						</div>
						<div class="news-list-icon my-auto ml-auto">
							<i class="fa-solid fa-angles-right left-auto mr-2"></i>
						</div>
					</div>
				</a>
			</li>
		</ul>
	{:else}
		<li class="py-8 text-gray-700">現在、お知らせはありません。</li>
	{/each}
</ul>
