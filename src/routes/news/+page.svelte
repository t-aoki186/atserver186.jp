<script lang="ts">
	import PostList from '#lib/components/PostList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>お知らせ | ATSERVER</title>
	<meta name="description" content="ATSERVERからのお知らせを掲載しています。" />
	<meta name="category" content="news" />
</svelte:head>

<main class="container mx-auto px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl">お知らせ</h1>
	<hr class="main-hr" />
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
	<PostList
		posts={data.posts}
		postRoute="/news/[slug]"
		emptyMessage="現在、お知らせはありません。"
	/>
</main>
