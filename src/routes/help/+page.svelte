<script lang="ts">
	import PostList from '#lib/components/PostList.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>ヘルプ | ATSERVER</title>
	<meta name="description" content="ATSERVERのブログ記事を掲載しています。" />
	<meta name="category" content="blog" />
</svelte:head>

<main class="container mx-auto px-5 pt-28 pb-16">
	<h1 class="mb-10 text-3xl">ヘルプ</h1>
	<PostList
		posts={data.posts}
		postRoute="/help/[slug]"
		emptyMessage="現在、ブログ記事はありません。"
	/>
</main>
